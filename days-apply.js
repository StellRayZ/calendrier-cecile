(function (global) {
  "use strict";

  var data = global.ADVENT_DATA;
  if (!data || !Array.isArray(data.days)) return;

  var days = data.days;
  var overrides = global.ADVENT_DAY_OVERRIDES || {};
  var bouquets = global.BouquetEngine && Array.isArray(global.BouquetEngine.BOUQUETS) ? global.BouquetEngine.BOUQUETS : [];

  if (typeof global.ADVENT_LOCK_BOUQUETS !== "boolean") global.ADVENT_LOCK_BOUQUETS = true;
  if (typeof global.ADVENT_ONLY_DAY_1 !== "boolean") global.ADVENT_ONLY_DAY_1 = false;

  function own(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }

  function mergeObject(target, source) {
    var out = Object.assign({}, target || {});
    if (source && typeof source === "object") {
      Object.keys(source).forEach(function (key) {
        out[key] = source[key];
      });
    }
    return out;
  }

  if (global.ADVENT_LOCK_BOUQUETS) {
    bouquets.forEach(function (bouquet) {
      bouquet.enabled = false;
    });
  }

  Object.keys(overrides).forEach(function (key) {
    var day = Number(key);
    if (!Number.isFinite(day) || day < 1 || day > days.length) return;
    var index = day - 1;
    var patch = overrides[key] || {};
    var baseDay = days[index] || {};
    var merged = Object.assign({}, baseDay, patch);

    if (own(patch, "title")) merged.title = patch.title;
    if (own(patch, "intro")) merged.intro = patch.intro;

    merged.bouquet = mergeObject(baseDay.bouquet, patch.bouquet);
    days[index] = merged;

    var bouquetPatch = patch.bouquet || {};
    if (index < bouquets.length) {
      var bouquet = bouquets[index];
      Object.keys(bouquetPatch).forEach(function (key) {
        if (key === "pot" && bouquetPatch.pot && typeof bouquetPatch.pot === "object") {
          bouquet.pot = mergeObject(bouquet.pot, bouquetPatch.pot);
        } else {
          bouquet[key] = bouquetPatch[key];
        }
      });

      if (own(patch, "photo")) bouquet.photo = patch.photo;
      if (own(patch, "photos")) bouquet.photos = patch.photos;
      if (own(patch, "photoFolder")) bouquet.photoFolder = patch.photoFolder;
      if (own(patch, "photoCaption")) bouquet.photoCaption = patch.photoCaption;
      if (own(patch, "photoMessage")) bouquet.photoMessage = patch.photoMessage;
      if (own(patch, "photoAlt")) bouquet.photoAlt = patch.photoAlt;
      if (own(patch, "message")) bouquet.message = patch.message;
      if (own(patch, "music")) bouquet.music = patch.music;
      if (own(patch, "spotify")) bouquet.spotify = patch.spotify;
      if (own(patch, "track")) bouquet.track = patch.track;
      if (own(patch, "song")) bouquet.song = patch.song;

      if (own(patch, "title") && !own(bouquetPatch, "name")) bouquet.name = patch.title;
      if (own(patch, "enabled")) bouquet.enabled = patch.enabled;
      if (own(bouquetPatch, "enabled")) bouquet.enabled = bouquetPatch.enabled;
      bouquet.day = day;
    }
  });
})(window);
