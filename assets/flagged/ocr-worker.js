/* Photo text reader, run in a worker so that the page can close it after each photo and the phone
   gets all its memory back (otherwise Android closes the page when the camera opens).
   PaddleOCR models (Apache-2.0) via eSearch-OCR (Apache-2.0) on ONNX Runtime Web (MIT). */
var engines = {}, uvdoc = null;
function loadOrt(base) {
  if (!self.ort) {
    importScripts(base + "lib/ort/ort.wasm.min.js");
    self.ort.env.wasm.wasmPaths = base + "lib/ort/";
    self.ort.env.wasm.numThreads = 1;
  }
}
// UVDoc (PaddleOCR text-image unwarping, Apache-2.0): flattens a curved label before it is read.
// The model is stored in two halves because the host limits the size of one file.
function flatten(m) {
  var P = m.base + "lib/paddle/";
  if (!uvdoc) uvdoc = Promise.all([1, 2].map(function (n) {
    return fetch(P + "uvdoc.onnx." + n).then(function (r) { if (!r.ok) throw new Error("uvdoc"); return r.arrayBuffer(); });
  })).then(function (parts) {
    var all = new Uint8Array(parts[0].byteLength + parts[1].byteLength);
    all.set(new Uint8Array(parts[0]), 0); all.set(new Uint8Array(parts[1]), parts[0].byteLength);
    return self.ort.InferenceSession.create(all);
  });
  return uvdoc.then(function (sess) {
    var w = m.w, h = m.h, n = w * h, src = new Uint8ClampedArray(m.buf), x = new Float32Array(3 * n);
    for (var i = 0; i < n; i++) { x[i] = src[i * 4] / 255; x[n + i] = src[i * 4 + 1] / 255; x[2 * n + i] = src[i * 4 + 2] / 255; }
    var feeds = {}; feeds[sess.inputNames[0]] = new self.ort.Tensor("float32", x, [1, 3, h, w]);
    return sess.run(feeds).then(function (r) {
      var t = r[sess.outputNames[0]], H = t.dims[2], W = t.dims[3], N = W * H, d = t.data, out = new Uint8ClampedArray(N * 4);
      for (var j = 0; j < N; j++) { out[j * 4] = d[j] * 255; out[j * 4 + 1] = d[N + j] * 255; out[j * 4 + 2] = d[2 * N + j] * 255; out[j * 4 + 3] = 255; }
      self.postMessage({ id: m.id, buf: out.buffer, w: W, h: H }, [out.buffer]);
    });
  });
}
self.onmessage = function (e) {
  var m = e.data, base = m.base, P = base + "lib/paddle/";
  if (m.op === "flatten") {
    Promise.resolve().then(function () { loadOrt(base); return flatten(m); })
      .catch(function (err) { self.postMessage({ id: m.id, error: String(err && err.message || err) }); });
    return;
  }
  Promise.resolve().then(function () {
    loadOrt(base);
    var key = m.models.rec;
    if (!engines[key]) {
      engines[key] = Promise.all([import(P + "esearch-ocr.js"), fetch(P + m.models.dic).then(function (r) { if (!r.ok) throw new Error("dic"); return r.text(); })])
        .then(function (x) {
          return x[0].init({ ort: self.ort, det: { input: P + m.models.det }, rec: { input: P + m.models.rec, decodeDic: x[1], optimize: { space: true } } });
        });
    }
    return engines[key];
  }).then(function (eng) {
    var img = new ImageData(new Uint8ClampedArray(m.buf), m.w, m.h);
    return eng.ocr(img);
  }).then(function (r) {
    self.postMessage({ id: m.id, src: (r.src || []).map(function (l) { return { text: l.text, mean: l.mean, box: l.box }; }) });
  }).catch(function (err) {
    self.postMessage({ id: m.id, error: String(err && err.message || err) });
  });
};
