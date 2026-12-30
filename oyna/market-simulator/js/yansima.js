/* Market Kur — zemindeki gerçek yansıma (yalnız Ekstra yüksek): sahne zeminin altından bir kez daha çizilir,
   cilalı karoda yumuşak ve bakış açısına göre güçlenen bir ayna gibi görünür. */
const YANSI = (() => {
  let acik = false, RT = null, zem = null; const kam = new THREE.PerspectiveCamera(), U_ = { tY: { value: null }, mY: { value: new THREE.Matrix4() }, gY: { value: 0 }, pY: { value: new THREE.Vector2(1, 1) } }, v = new THREE.Vector3(), h = new THREE.Vector3(), bo = new THREE.Vector2(), yon = new THREE.Matrix4();
  function malzeme(m) {
    m.onBeforeCompile = s => { Object.assign(s.uniforms, U_); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 mY; varying vec4 vY;').replace('#include <project_vertex>', '#include <project_vertex>\nvY = mY * modelMatrix * vec4( transformed, 1.0 );');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D tY; uniform float gY; uniform vec2 pY; varying vec4 vY;').replace('#include <opaque_fragment>', `if ( gY > 0.0 ) {
        vec2 q_ = vY.xy / vY.w; vec3 y_ = texture2D( tY, q_ ).rgb * 0.28; float yay_ = 1.6 + 2.6 * clamp( vY.w * 0.10, 0.0, 1.0 );
        y_ += ( texture2D( tY, q_ + pY * vec2( yay_, 0.4 ) ).rgb + texture2D( tY, q_ - pY * vec2( yay_, 0.4 ) ).rgb + texture2D( tY, q_ + pY * vec2( 0.4, yay_ * 1.5 ) ).rgb + texture2D( tY, q_ - pY * vec2( 0.4, yay_ * 1.5 ) ).rgb ) * 0.18;
        float f_ = pow( 1.0 - clamp( dot( normalize( vViewPosition ), normal ), 0.0, 1.0 ), 3.0 ); outgoingLight = mix( outgoingLight, min( y_, vec3( 1.6 ) ), gY * ( 0.17 + 0.58 * f_ ) ); }
      #include <opaque_fragment>`); };
    m.customProgramCacheKey = () => 'yansi'; return m;
  }
  const zemin = p => { zem = p; malzeme(p.material); };
  function ac(a) { acik = a; if (!a) { U_.gY.value = 0; U_.tY.value = null; if (RT) { RT.dispose(); RT = null; } } }
  function ciz() {
    if (!acik || !zem || U.st === 'menu' || demo || HX.z > GD + .4 || camera.position.y < .2) { U_.gY.value = 0; return; }
    renderer.getDrawingBufferSize(bo); const w = Math.max(2, bo.x >> 1), y = Math.max(2, bo.y >> 1); if (!RT) RT = new THREE.WebGLRenderTarget(w, y, { type: THREE.HalfFloatType, samples: 2 }); else if (RT.width !== w || RT.height !== y) RT.setSize(w, y);
    camera.updateMatrixWorld(); v.setFromMatrixPosition(camera.matrixWorld); yon.extractRotation(camera.matrixWorld); h.set(0, 0, -1).applyMatrix4(yon).add(v); kam.position.set(v.x, -v.y, v.z); kam.up.set(0, 1, 0).applyMatrix4(yon); kam.up.y *= -1; h.y *= -1; kam.lookAt(h); kam.near = camera.near; kam.far = camera.far; kam.updateMatrixWorld(); kam.projectionMatrix.copy(camera.projectionMatrix); kam.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
    U_.mY.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(kam.projectionMatrix).multiply(kam.matrixWorldInverse);
    const cv = camera.children.map(c => c.visible); camera.children.forEach(c => c.visible = false); zem.visible = false; U_.gY.value = 0; U_.tY.value = null; const e = renderer.getRenderTarget(); renderer.setRenderTarget(RT); renderer.clear(); renderer.render(scene, kam); renderer.setRenderTarget(e); zem.visible = true; camera.children.forEach((c, i) => c.visible = cv[i]);
    U_.tY.value = RT.texture; U_.pY.value.set(1 / w, 1 / y); U_.gY.value = 1;
  }
  return { zemin, ac, ciz, get acik() { return acik; }, _U: U_, get RT() { return RT; } };
})();
