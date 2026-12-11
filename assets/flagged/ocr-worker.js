/* Photo text reader, run in a worker so that the page can close it after each photo and the phone
   gets all its memory back (otherwise Android closes the page when the camera opens).
   PaddleOCR models (Apache-2.0) via eSearch-OCR (Apache-2.0) on ONNX Runtime Web (MIT). */
var engines = {};
self.onmessage = function (e) {
  var m = e.data, base = m.base, P = base + "lib/paddle/";
  Promise.resolve().then(function () {
    if (!self.ort) {
      importScripts(base + "lib/ort/ort.wasm.min.js");
      self.ort.env.wasm.wasmPaths = base + "lib/ort/";
      self.ort.env.wasm.numThreads = 1;
    }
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
