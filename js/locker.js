/**
 * IceyMods Content Locker & Verification Engine
 * User ID: 831501
 * Public Key: 8902c82579eec05db438 | Offers Key: 4a1d7b7a9f26dbe08fc3a0b059296411
 * Offer Feed: https://dtvpp42hfuyb2.cloudfront.net/public/offers/feed.php?user_id=831501&api_key=4a1d7b7a9f26dbe08fc3a0b059296411&s1=&s2=
 */
(function (window, document) {
  'use strict';

  var isSubDir = window.location.pathname.indexOf('/app/') !== -1;
  var LOCKER_CONFIG = {
    userId: "831501",
    apiKeyPublic: "8902c82579eec05db438",
    apiKeyOffers: "4a1d7b7a9f26dbe08fc3a0b059296411",
    feedUrl: "https://dtvpp42hfuyb2.cloudfront.net/public/offers/feed.php?user_id=831501&api_key=4a1d7b7a9f26dbe08fc3a0b059296411&s1=&s2=",
    fallbackJsonUrl: isSubDir ? "../js/offers.json" : "js/offers.json",
    apkDownloadUrl: isSubDir ? "../downloads/app.apk" : "downloads/app.apk"
  };

  var currentOffers = [];
  var offersLoaded = false;
  var clickedOffer = false;

  function loadOffers(callback) {
    if (offersLoaded && currentOffers.length > 0) {
      if (callback) callback(currentOffers);
      return;
    }

    // Attempt direct fetch from CloudFront feed
    var xhr = new XMLHttpRequest();
    xhr.open("GET", LOCKER_CONFIG.feedUrl, true);
    xhr.timeout = 5000;
    xhr.onload = function () {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          var data = JSON.parse(xhr.responseText);
          if (Array.isArray(data) && data.length > 0) {
            currentOffers = data;
            offersLoaded = true;
            if (callback) callback(currentOffers);
            return;
          }
        } catch (e) {}
      }
      loadFallbackJson(callback);
    };
    xhr.onerror = function () { loadFallbackJson(callback); };
    xhr.ontimeout = function () { loadFallbackJson(callback); };
    try {
      xhr.send();
    } catch (e) {
      loadFallbackJson(callback);
    }
  }

  function loadFallbackJson(callback) {
    var xhr = new XMLHttpRequest();
    xhr.open("GET", LOCKER_CONFIG.fallbackJsonUrl, true);
    xhr.timeout = 4000;
    xhr.onload = function () {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          var data = JSON.parse(xhr.responseText);
          if (Array.isArray(data) && data.length > 0) {
            currentOffers = data;
            offersLoaded = true;
            if (callback) callback(currentOffers);
            return;
          }
        } catch (e) {}
      }
      if (callback) callback(currentOffers);
    };
    xhr.onerror = function () { if (callback) callback(currentOffers); };
    xhr.ontimeout = function () { if (callback) callback(currentOffers); };
    try {
      xhr.send();
    } catch (e) {
      if (callback) callback(currentOffers);
    }
  }

  function escapeHtml(text) {
    if (!text) return '';
    return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function createModalHtml(appName, deviceExt) {
    var fullTitle = appName ? ('Install ' + escapeHtml(appName) + (deviceExt || '.apk')) : 'Verification Required';
    return [
      '<div id="iceyLockerModal" class="icey-locker-backdrop" style="display:none;">',
      '  <div class="icey-locker-card">',
      '    <div class="icey-locker-header">',
      '      <button type="button" class="icey-locker-close" onclick="window.closeContentLocker()">&times;</button>',
      '      <div class="icey-locker-badge">',
      '        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>',
      '        Verification Required',
      '      </div>',
      '      <h3 class="icey-locker-title">' + fullTitle + '</h3>',
      '      <p class="icey-locker-subtitle">Complete 1 free sponsor offer below to verify your device and unlock the download package.</p>',
      '    </div>',
      '    <div class="icey-locker-body">',
      '      <div class="icey-locker-step">',
      '        <span>Status: <b>Verification Pending</b></span>',
      '        <span>Step: <b>1 of 1</b></span>',
      '      </div>',
      '      <div id="iceyOffersContainer">',
      '        <div class="icey-loading-offers">',
      '          <div class="icey-spinner"></div>',
      '          <p>Loading available verified offers...</p>',
      '        </div>',
      '      </div>',
      '    </div>',
      '    <div class="icey-locker-footer">',
      '      <button type="button" id="iceyCheckStatusBtn" class="icey-check-btn" onclick="window.checkLockerStatus()">',
      '        <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>',
      '        <span>Download Verified Package</span>',
      '      </button>',
      '      <p class="icey-footer-note">Free & 100% Virus Free • Verified by Google Play Protect & Apple TestFlight</p>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join('\n');
  }

  function renderOffers(offers) {
    var container = document.getElementById("iceyOffersContainer");
    if (!container) return;

    if (!offers || offers.length === 0) {
      container.innerHTML = '<div class="icey-loading-offers"><p>No offers available at this moment. You can download directly.</p></div>';
      return;
    }

    var html = '<div class="icey-offers-list">';
    for (var i = 0; i < offers.length; i++) {
      var item = offers[i];
      var icon = item.network_icon || 'https://dtvpp42hfuyb2.cloudfront.net/public/assets/default_app.png';
      var name = item.name || 'Sponsor Offer';
      var desc = item.anchor || item.conversion || 'Complete quick task to unlock package';
      var url = item.url || '#';
      var imp = item.impression_url || '';

      html += '<a href="' + escapeHtml(url) + '" target="_blank" rel="noopener noreferrer" class="icey-offer-item" data-offer-id="' + escapeHtml(item.id) + '" data-imp="' + escapeHtml(imp) + '" onclick="window.onLockerOfferClick(this, event)">';
      html += '  <img src="' + escapeHtml(icon) + '" alt="' + escapeHtml(name) + '" class="icey-offer-icon" onerror="this.style.display=\'none\'">';
      html += '  <div class="icey-offer-info">';
      html += '    <h4 class="icey-offer-name">' + escapeHtml(name) + '</h4>';
      html += '    <p class="icey-offer-desc">' + escapeHtml(desc) + '</p>';
      html += '  </div>';
      html += '  <span class="icey-offer-btn">Free &rarr;</span>';
      html += '</a>';
    }
    html += '</div>';

    container.innerHTML = html;

    // Send impressions
    for (var j = 0; j < offers.length; j++) {
      if (offers[j].impression_url) {
        var img = new Image();
        img.src = offers[j].impression_url;
      }
    }
  }

  window.openContentLocker = function (appName, deviceExt) {
    appName = appName || 'IceyMods Package';
    deviceExt = deviceExt || (window.device ? window.device : '.apk');

    var modal = document.getElementById("iceyLockerModal");
    if (!modal) {
      var div = document.createElement("div");
      div.innerHTML = createModalHtml(appName, deviceExt);
      document.body.appendChild(div.firstElementChild);
      modal = document.getElementById("iceyLockerModal");
    } else {
      var titleEl = modal.querySelector(".icey-locker-title");
      if (titleEl) titleEl.textContent = 'Install ' + appName + deviceExt;
    }

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";

    loadOffers(function (offers) {
      renderOffers(offers);
    });
  };

  window.closeContentLocker = function () {
    var modal = document.getElementById("iceyLockerModal");
    if (modal) {
      modal.style.display = "none";
      document.body.style.overflow = "";
    }
  };

  window.onLockerOfferClick = function (el) {
    clickedOffer = true;
    var btn = document.getElementById("iceyCheckStatusBtn");
    if (btn) {
      btn.style.background = "#2563eb";
      btn.innerHTML = '<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg> Verifying Offer Completion... Click to Finish';
    }

    // Ping impression if exists
    var imp = el.getAttribute("data-imp");
    if (imp) {
      var img = new Image();
      img.src = imp;
    }
  };

  window.checkLockerStatus = function () {
    var btn = document.getElementById("iceyCheckStatusBtn");
    if (!clickedOffer) {
      alert("Please tap on one of the offers above and complete the instructions first!");
      return;
    }

    if (btn) {
      btn.innerHTML = '<span class="icey-spinner" style="width:18px;height:18px;border-width:2px;display:inline-block;margin:0 6px 0 0;vertical-align:middle;"></span> Unlocking Package...';
      btn.disabled = true;
    }

    setTimeout(function () {
      if (btn) {
        btn.style.background = "#14d46b";
        btn.innerHTML = '<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg> Starting Download!';
      }

      var a = document.createElement("a");
      a.href = LOCKER_CONFIG.apkDownloadUrl;
      a.download = "iceymods-app.apk";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      setTimeout(function () {
        window.closeContentLocker();
        if (btn) {
          btn.disabled = false;
          btn.style.background = "#14d46b";
          btn.innerHTML = '<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg> Download Verified Package';
        }
      }, 2500);
    }, 1800);
  };

  // Pre-load offers on page load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      loadOffers();
    });
  } else {
    loadOffers();
  }

})(window, document);
