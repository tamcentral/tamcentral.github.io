/* Market Kur — ışık: günün saatine göre gökyüzü ve sokak, içeride köşe gölgeleri ve lamba parlaması.
   Akşam olunca sokak kararır, evlerin camları, sokak lambaları ve farlar yanar; dükkânın içi aydınlık kalır. */
const ISIK = (() => {
  /* bütün malzemeler: dükkânın dışındaysa akşam tonu. Sis bilgisinin küsuratında dükkân boyu taşınır, ek ayar gerekmez */
  const C = THREE.ShaderChunk;
  C.fog_pars_vertex = C.fog_pars_vertex.replace('varying float vFogDepth;', 'varying float vFogDepth; varying vec3 vDunya;');
  C.fog_vertex = C.fog_vertex.replace('vFogDepth = - mvPosition.z;', 'vFogDepth = - mvPosition.z; vDunya = cameraPosition + mvPosition.xyz * mat3( viewMatrix );');
  C.fog_pars_fragment = C.fog_pars_fragment.replace('varying float vFogDepth;', 'varying float vFogDepth; varying vec3 vDunya; float isi_ = 0.0;');
  C.fog_fragment = C.fog_fragment.replace('gl_FragColor.rgb = mix(', `float aks_ = fract( fogFar ) * 2.0; float kes_ = ( floor( fogNear + 0.00002 ) - 60.0 ) / 9.0;
	float hv_ = floor( fogFar + 0.00002 ) - 165.0; float kar2_ = hv_ < 9.5 ? hv_ / 9.0 : 0.0; float yag_ = hv_ > 9.5 ? ( hv_ - 10.0 ) / 9.0 : 0.0;
	if ( hv_ > 0.5 ) { /* kar ve ıslaklık: dışarıda yukarı bakan her yüzeyi örter */
		vec2 g0_ = vec2( floor( fract( fogNear ) * 100.0 + 0.002 ), floor( fract( fract( fogNear ) * 100.0 + 0.002 ) * 100.0 + 0.3 ) ); vec2 d0_ = max( max( - vDunya.xz, vDunya.xz - g0_ ), 0.0 );
		float ds_ = max( smoothstep( 0.02, 0.12, length( d0_ ) ), smoothstep( 3.02, 3.1, vDunya.y ) ); vec3 nn_ = normalize( cross( dFdx( vDunya ), dFdy( vDunya ) ) );
		float sac_ = 1.0 - step( - 0.1, vDunya.x ) * step( vDunya.x, g0_.x + 0.1 ) * step( g0_.y - 0.1, vDunya.z ) * step( vDunya.z, g0_.y + 1.05 ) * step( vDunya.y, 2.0 );
		float kisi_ = step( 0.25, vDunya.y ) * step( vDunya.y, 2.2 ) * step( g0_.y + 0.1, vDunya.z ) * step( vDunya.z, g0_.y + 4.45 ); float ust_ = smoothstep( 0.45, 0.80, nn_.y ) * ds_ * sac_ * ( 1.0 - kisi_ ); float ben_ = 0.5 + 0.5 * sin( vDunya.x * 1.7 + sin( vDunya.z * 1.3 ) * 1.6 ) * sin( vDunya.z * 2.1 + sin( vDunya.x * 0.9 ) * 1.4 );
		float yol_ = step( g0_.y + 4.6, vDunya.z ) * step( vDunya.z, g0_.y + 11.0 ) * step( vDunya.y, 0.12 );
		float ort_ = mix( 0.93, 0.30 + 0.45 * ben_, yol_ ); vec3 kb_ = vec3( 0.93, 0.955, 0.99 ) * ( 0.62 + 0.38 * clamp( dot( gl_FragColor.rgb, vec3( 0.4 ) ) + 0.35, 0.0, 1.0 ) );
		gl_FragColor.rgb = mix( gl_FragColor.rgb, kb_, ust_ * kar2_ * ort_ );
		gl_FragColor.rgb = mix( gl_FragColor.rgb, gl_FragColor.rgb * 0.66 + vec3( 0.05, 0.06, 0.075 ) + vec3( 0.10, 0.115, 0.13 ) * smoothstep( 0.62, 0.8, ben_ ), ust_ * yag_ * step( vDunya.y, 0.2 ) );
	}
	if ( aks_ > 0.004 || kes_ > 0.05 ) {
		float b_ = fract( fogNear ) * 100.0; vec2 g_ = vec2( floor( b_ + 0.002 ), floor( fract( b_ + 0.002 ) * 100.0 + 0.3 ) );
		vec2 d_ = max( max( - vDunya.xz, vDunya.xz - g_ ), 0.0 ); float u_ = length( d_ );
		float dis_ = max( smoothstep( 0.02, 0.12, u_ ), smoothstep( 3.02, 3.1, vDunya.y ) );
		float on_ = exp( - max( vDunya.z - g_.y, 0.0 ) * 0.42 ) * step( g_.y - 0.05, vDunya.z ) * smoothstep( 1.6, 0.0, max( - vDunya.x, vDunya.x - g_.x ) ) * smoothstep( 3.4, 1.0, vDunya.y );
		vec3 ton_ = mix( vec3( 1.0 ), mix( vec3( 1.05, 0.86, 0.70 ), vec3( 0.33, 0.40, 0.64 ), smoothstep( 0.25, 0.95, aks_ ) ), smoothstep( 0.0, 0.45, aks_ ) );
		ton_ = mix( ton_, vec3( 1.02, 0.90, 0.70 ), on_ * 0.85 * smoothstep( 0.3, 1.0, aks_ ) );
		#ifdef USE_EMISSIVEMAP
			isi_ = 1.0;
		#endif
		ton_ = mix( ton_, vec3( 1.0 ), isi_ );
		gl_FragColor.rgb *= mix( vec3( 1.0 ), ton_, dis_ );
		if ( kes_ > 0.05 ) { /* elektrik kesikken: içerisi karanlık, camdan sızan gün ışığı ve elindeki fener */
			vec3 b2_ = vDunya - cameraPosition; float uz_ = length( b2_ ); vec3 ile_ = - vec3( viewMatrix[ 0 ][ 2 ], viewMatrix[ 1 ][ 2 ], viewMatrix[ 2 ][ 2 ] );
			float fen_ = smoothstep( 0.86, 0.975, dot( b2_ / max( uz_, 0.001 ), ile_ ) ) * ( 1.0 - smoothstep( 4.0, 12.0, uz_ ) );
			vec3 kar_ = vec3( 0.13, 0.16, 0.26 ) + ( 1.0 - aks_ ) * vec3( 0.42, 0.44, 0.46 ) * exp( - max( g_.y - vDunya.z, 0.0 ) * 0.55 );
			gl_FragColor.rgb *= mix( vec3( 1.0 ), mix( kar_, vec3( 1.04, 0.98, 0.86 ), fen_ ), kes_ * ( 1.0 - dis_ ) );
		}
	}
	gl_FragColor.rgb = mix(`);
  let aks = 0, kesik = 0, yag = 0, kar = 0, G = null, gok2 = null, HV = null, HM = null, LM = null, zam = 0; const gece = { value: 0 };
  const kon = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  /* köşe gölgesi: kenara doğru koyulaşan şerit */
  const AOT = kon(8, 128, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); for (let i = 0; i <= 10; i++) g.addColorStop(i / 10, `rgba(28,34,46,${(.5 * (1 - i / 10) ** 2.4).toFixed(3)})`); x.fillStyle = g; x.fillRect(0, 0, w, h); }), HAT = kon(128, 128, (x, w) => { const g = x.createRadialGradient(64, 64, 4, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.35, 'rgba(255,255,255,.42)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); });
  const AOM = new THREE.MeshBasicMaterial({ map: AOT, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false });
  /* a→b kenarı koyu, a+iç yönünde açılan dörtgen */
  function kur() {
    if (G) scene.remove(G); G = new THREE.Group(); scene.add(G); if (demo) return; const P = [], U_ = [], I = [], H = 3, e = .055, q4 = (a, b, v) => { const n = P.length / 3; P.push(...a, ...b, b[0] + v[0], b[1] + v[1], b[2] + v[2], a[0] + v[0], a[1] + v[1], a[2] + v[2]); U_.push(0, 1, 1, 1, 1, 0, 0, 0); I.push(n, n + 1, n + 2, n, n + 2, n + 3); };
    const y = .0045, f = .62, t = .75, yt = H - .009, K_ = [[e, e], [GW - e, e], [GW - e, GD - e], [e, GD - e]], iv = [[0, 1], [-1, 0], [0, -1], [1, 0]];
    for (let i = 0; i < 4; i++) { const a = K_[i], b = K_[(i + 1) % 4], v = iv[i]; q4([a[0], y, a[1]], [b[0], y, b[1]], [v[0] * f, 0, v[1] * f]); q4([a[0], yt, a[1]], [b[0], yt, b[1]], [v[0] * t, 0, v[1] * t]); if (i !== 2) { q4([a[0], yt, a[1]], [b[0], yt, b[1]], [0, -.42, 0]); }
      const d = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(...d), k = .5; if (i !== 2) { q4([a[0], 1.36, a[1]], [a[0], H, a[1]], [d[0] / L * k, 0, d[1] / L * k]); q4([b[0], 1.36, b[1]], [b[0], H, b[1]], [-d[0] / L * k, 0, -d[1] / L * k]); /* fayansların önünde de sürsün ki köşede kesilmesin */ const o = .036, n = iv[i], ux = d[0] / L, uz = d[1] / L, a2 = [a[0] + n[0] * o + ux * o, a[1] + n[1] * o + uz * o], b2 = [b[0] + n[0] * o - ux * o, b[1] + n[1] * o - uz * o]; q4([a2[0], .16, a2[1]], [a2[0], 1.36, a2[1]], [ux * k, 0, uz * k]); q4([b2[0], .16, b2[1]], [b2[0], 1.36, b2[1]], [-ux * k, 0, -uz * k]); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U_, 2)); g.setIndex(I); const m = new THREE.Mesh(g, AOM); m.renderOrder = 1; m.frustumCulled = false; G.add(m);
    /* tavandaki lambaların etrafında yumuşak parlama */
    const nx = Math.round(GW / 2.6), nz = Math.round(GD / 2.6), M = new THREE.Matrix4(); if (!LM) LM = new THREE.MeshBasicMaterial({ map: HAT, color: '#fff3d8', transparent: true, opacity: .34, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(2.5, 2.5).rotateX(PI / 2), LM, nx * nz); for (let i = 0, k = 0; i < nx; i++) for (let j = 0; j < nz; j++, k++) im.setMatrixAt(k, M.makeTranslation((i + .5) * GW / nx, H - .012, (j + .5) * GD / nz)); im.frustumCulled = false; im.renderOrder = 2; G.add(im);
    /* sokak lambaları: ampulde ışık halesi, yerde ışık gölü */
    const O = GW / 2, L = [[-3.4, GD + 4.3, 1], [GW + 3.4, GD + 4.3, 1], [O - 14, GD + 11.5, -1], [O + 1, GD + 11.5, -1], [O + 14, GD + 11.5, -1]]; if (!HV) { HV = new THREE.MeshBasicMaterial({ map: HAT, color: '#ffc873', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }); HM = new THREE.SpriteMaterial({ map: HAT, color: '#ffdc9a', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }); }
    const yer = new THREE.InstancedMesh(new THREE.PlaneGeometry(7.5, 7.5).rotateX(-PI / 2), HV, L.length); L.forEach(([a, b, s], i) => { yer.setMatrixAt(i, M.makeTranslation(a, .03, b + s * .9)); const p = new THREE.Sprite(HM); p.scale.setScalar(1.9); p.position.set(a, AMP[1], b + s * AMP[0]); G.add(p); }); yer.frustumCulled = false; yer.renderOrder = 2; G.add(yer); G.userData.gece = [yer, ...G.children.filter(q => q.isSprite)];
    if (!gok2) { gok2 = FPS.skyDome(scene, 0, 0, '#263a72', '#e58a5c', '#ffd79a', 176); gok2.material.fog = false; gok2.material.transparent = true; gok2.renderOrder = -1; } gok2.position.x = GW / 2; gok2.position.z = GD / 2; koy(aks);
  }
  const AMP = [.95, 3.9];
  function koy(a) {
    aks = a; const F = scene.fog; F.near = 60 + Math.round(kesik * 9) + GW * .01 + GD * .0001; F.far = 165 + (kar > 0 ? Math.round(kar * 9) : yag > 0 ? 10 + Math.round(yag * 9) : 0) + Math.min(.49, a * .49); const kp = Math.max(yag, kar * .75); if (gokM) gokM.material.color.setRGB(1 - kp * .36, 1 - kp * .32, 1 - kp * .28); F.color.setRGB(.545 - a * .33, .672 - a * .50, .745 - a * .42);
    gece.value = Math.max(0, Math.min(1, (a - .28) / .4)); if (gok2) { gok2.visible = a > .01; gok2.material.opacity = Math.min(1, a * 1.7); const k = Math.max(0, (a - .4) / .6); gok2.material.color.setRGB(1 - k * .80, 1 - k * .72, 1 - k * .42); } if (HV) { HV.opacity = .42 * gece.value; HM.opacity = .8 * gece.value; for (const m of G.userData.gece || []) m.visible = gece.value > 0; }
    const s = SUSLE.gun(); sun.color.set(s[1]).lerp(new THREE.Color('#ffd3a0'), Math.min(.6, a * 1.4) * (1 - a * .5)); sun.intensity = (1.9 - a * .55) * (1 - kp * .34);
  }
  /* sabah 9'dan 17'ye gündüz, 19'da gün batımı, 21'de karanlık */
  const hedef = () => { if (U.st === 'menu') return Math.max(0, Math.min(1, .5 - .62 * Math.cos(zaman / 13))); if (demo || !(sure > 0)) return 0; const t = Math.min(1, sure / GUN), k = (t - .62) / .36; return Math.max(0, Math.min(1, k)); };
  function adim(dt) { if ((zam -= dt) > 0) return; zam = .25; const h = hedef(); if (Math.abs(h - aks) > .002) koy(Math.abs(h - aks) > .3 ? h : aks + (h - aks) * .5); }
  return { kur, adim, koy, gece, hava(y, k) { yag = y; kar = k; koy(aks); }, kes(v) { kesik = v; if (LM) LM.opacity = .34 * (1 - v); koy(aks); }, get aks() { return aks; } };
})();
