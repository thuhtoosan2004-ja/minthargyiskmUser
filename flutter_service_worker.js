'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".git/COMMIT_EDITMSG": "10eaa51f175bf1db4a1ef0a026bd9d64",
".git/config": "ce2301b0990798135d3c3ff68b752a89",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/HEAD": "cf7dd3ce51958c5f13fece957cc417fb",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/commit-msg.sample": "579a3c1e12a1e74a98169175fb913012",
".git/hooks/fsmonitor-watchman.sample": "a0b2633a2c8e97501610bd3f73da66fc",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-commit.sample": "5029bfab85b1c39281aa9697379ea444",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/pre-rebase.sample": "56e45f2bcbc8226d2b4200f7c46371bf",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "2b5c047bdb474555e1787db32b2d2fc5",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/hooks/sendemail-validate.sample": "4d67df3a8d5c98cb8565c07e42be0b04",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/index": "6082c4f20d553921063b2ef9fe54eeda",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "915ba798b7302104303fc6c4a7fb3d81",
".git/logs/refs/heads/main": "8a8b92b8c139d62867072cdd21807b40",
".git/logs/refs/remotes/origin/main": "e37adf7c93a9bd64637e6e9bd69f2074",
".git/objects/06/b2695c25aefdf5401032362c5db61ad60a6522": "327e279794ac4010688055fc3c35a7a7",
".git/objects/09/8fd37689372f090522a13c5a0c7dfcac17e11d": "37768f977241b99fed59513441cd20e4",
".git/objects/0a/e4c5d150926507b4aec8907d2d201a655dcc48": "0fe9397266b54311a6568430d4f7adff",
".git/objects/12/de5643157e3889221eaf16fb2c015785cef9cc": "3d510d81ecdf91f39ff85e07d652dbc3",
".git/objects/1a/d7683b343914430a62157ebf451b9b2aa95cac": "94fdc36a022769ae6a8c6c98e87b3452",
".git/objects/1b/40bd805bc29b7702dc34222af752e8e5371633": "dfaa0775bc056eb43a79ae055c8d3664",
".git/objects/1e/73f2d1cf718a3fd39dbf5fa8e06b66c1271976": "8db9b998406be68ed8f90ede7e22a78d",
".git/objects/21/cff9b861f778f001ea35afbd76c2237ada99c7": "9ac5a1fb4e9f0e7fe4cb3912a00b6130",
".git/objects/23/755d70210066a45a62ea7b2bbdc5b2b7a062aa": "af33c51a08858d412a42aa039f653c73",
".git/objects/2e/c386cc7aa8460d9069df206c9e3e571df3679b": "e8657b1be9d9f985b591866562c362d7",
".git/objects/2f/5c06c0b13e7907b832e9425e9e2cb3cc53c3bf": "f59bef205e6a42b359ad91b8db1ceeaa",
".git/objects/38/1e5cdfdc9ab597dccb4396825597dded76f8eb": "a20f267bd5233a1721cab61ca894de6d",
".git/objects/39/0fb92072b125be88148561811f4bd8c0635947": "8b8e773635975750dad9f32e20ac7559",
".git/objects/3f/ede5efcdaf8a5121dbb80081027dd70760f2b7": "469c9f5ccc34dd86151e2fc18beb388b",
".git/objects/46/20bb4006492900dc9f43f8b9f73b346ca7423a": "39091e7c71de48a82f1bae86305bec70",
".git/objects/47/d2196831dae5809c8e3f1d882c6b4e4572ee93": "490e1c3c02b985d7137d916e2ef0cd69",
".git/objects/4c/51fb2d35630595c50f37c2bf5e1ceaf14c1a1e": "a20985c22880b353a0e347c2c6382997",
".git/objects/50/5e2c5e34905d4f91168582f5dab6fa74258df1": "f694adf055c8a5d459110bd5bf368841",
".git/objects/52/a661b4c7b5ff3f807ce319e0a44ce6943b3606": "ce542191a9ec016bcb44e5c4b2a881ab",
".git/objects/53/18a6956a86af56edbf5d2c8fdd654bcc943e88": "a686c83ba0910f09872b90fd86a98a8f",
".git/objects/53/3d2508cc1abb665366c7c8368963561d8c24e0": "4592c949830452e9c2bb87f305940304",
".git/objects/56/2976ae5ac55fffe2719ebd0f589eac9944170d": "9c36b828a3f998400695810097981da3",
".git/objects/58/884325f1a755d94ec44e574e5f00667e9193e2": "8baf54f63710881e95154b4a86fb0476",
".git/objects/5b/d853e9d64e1bd819c740eb6f4841154e5e3b84": "5bb69c4e15dd9fcaa561bcfa7f63b3ec",
".git/objects/65/7b7d0b3c5593d54911a6bd63e7b79d7fdf0268": "650a0530c3bb67d33ba8157556e6f24d",
".git/objects/6b/9862a1351012dc0f337c9ee5067ed3dbfbb439": "85896cd5fba127825eb58df13dfac82b",
".git/objects/6c/b48ec4bce6c1126bb219482f73b4c7cc3b8caf": "3eb7bce6647a693f93fc21dceae3c1b1",
".git/objects/70/a234a3df0f8c93b4c4742536b997bf04980585": "d95736cd43d2676a49e58b0ee61c1fb9",
".git/objects/71/bb24bf332a9b4c4aabc6b9e4df1a216e0b22bc": "0e16ac5a5457e8dd981af0b1cba81c49",
".git/objects/73/c63bcf89a317ff882ba74ecb132b01c374a66f": "6ae390f0843274091d1e2838d9399c51",
".git/objects/7f/6873b10b0367da1448998cdd2fe803d56a926a": "2e84bcd30bf3e7372a1faa60b55e1f70",
".git/objects/87/f2f157fcd5744727d2fc1855bdf0d8afc0799e": "cc6d1cb9d7f095585e30b8354fd305b2",
".git/objects/88/cfd48dff1169879ba46840804b412fe02fefd6": "e42aaae6a4cbfbc9f6326f1fa9e3380c",
".git/objects/8a/aa46ac1ae21512746f852a42ba87e4165dfdd1": "1d8820d345e38b30de033aa4b5a23e7b",
".git/objects/8e/3c7d6bbbef6e7cefcdd4df877e7ed0ee4af46e": "025a3d8b84f839de674cd3567fdb7b1b",
".git/objects/9b/d3accc7e6a1485f4b1ddfbeeaae04e67e121d8": "784f8e1966649133f308f05f2d98214f",
".git/objects/9c/9b925ed0637016ce94dc81f3302b2146d915b4": "d97009864235fab8496e65e5c0d6787e",
".git/objects/ab/1b26745a490f708e7d0b988d3f389c287f6b4d": "994d024b62e497632f78def848b92eed",
".git/objects/ac/72a0a0977f981ab0caa7edf66acedc7d31bd19": "cb8ae018f8fb225e5bc3f4ed6c2c53db",
".git/objects/ac/d70fa2bf9b3be9c4d2ab14a80e91a8591e52ef": "a511f99d015810d3211fb7830ca2be08",
".git/objects/b3/6bd04c829d7c45297d51a6fbab8f7c201cbaa8": "fbdceb0a249e0bc917d2824f0f0d0edf",
".git/objects/b7/49bfef07473333cf1dd31e9eed89862a5d52aa": "36b4020dca303986cad10924774fb5dc",
".git/objects/b8/5acd6b5586972568934bfbd4ef6c4d9d16a462": "f62590697c20e9c3b5c1950b53a3aed1",
".git/objects/b9/2a0d854da9a8f73216c4a0ef07a0f0a44e4373": "f62d1eb7f51165e2a6d2ef1921f976f3",
".git/objects/b9/6a5236065a6c0fb7193cb2bb2f538b2d7b4788": "4227e5e94459652d40710ef438055fe5",
".git/objects/c4/f07b9d6b8d448105d3891ff8dfc5c5075a3c27": "7b6a2cec005dbd4eee46bede1c54df6a",
".git/objects/c8/08fb85f7e1f0bf2055866aed144791a1409207": "92cdd8b3553e66b1f3185e40eb77684e",
".git/objects/c9/bdd0439d024783a5f739572f96289f4de53a37": "5418b327b8d750b6d4ecb3666d75ac28",
".git/objects/d4/03cbc284b15b8e54273b5c4fe140e28c72e0ac": "988ed551352b6a60391d4ce95969b758",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/d6/9c56691fbdb0b7efa65097c7cc1edac12a6d3e": "868ce37a3a78b0606713733248a2f579",
".git/objects/d7/7cfefdbe249b8bf90ce8244ed8fc1732fe8f73": "9c0876641083076714600718b0dab097",
".git/objects/d9/45feef248ad00c4b1336b542a85286fdcb0f75": "f4dcfe7c6f1616666605d07b1058f91b",
".git/objects/dc/11fdb45a686de35a7f8c24f3ac5f134761b8a9": "761c08dfe3c67fe7f31a98f6e2be3c9c",
".git/objects/e0/7ac7b837115a3d31ed52874a73bd277791e6bf": "74ebcb23eb10724ed101c9ff99cfa39f",
".git/objects/e1/0e5659de9b412cc9c18fbb835e39434600914d": "921eca2207d931999f6231a9622b2b4a",
".git/objects/e2/6fd1ce55fc74a3042c8d4260dfdc368a3432d3": "5097d51ffc6842deb786bd13bf720782",
".git/objects/e9/1b9a279ee6dd29c58ca3a4c9488099e1b34ee3": "d0cd9049217ace25b3d0a12e464b35b5",
".git/objects/e9/42402a85518dbe8b0fb22715fdc8ed38212db6": "300b59795c83668de1eaf1985c28f5b1",
".git/objects/e9/94225c71c957162e2dcc06abe8295e482f93a2": "2eed33506ed70a5848a0b06f5b754f2c",
".git/objects/eb/9b4d76e525556d5d89141648c724331630325d": "37c0954235cbe27c4d93e74fe9a578ef",
".git/objects/eb/c3a240c1c34fc8d82ad9bcfcf5fa987e200700": "ce1ee20b17ea7e11dfaf300280ede406",
".git/objects/f2/04823a42f2d890f945f70d88b8e2d921c6ae26": "6b47f314ffc35cf6a1ced3208ecc857d",
".git/objects/f5/72b90ef57ee79b82dd846c6871359a7cb10404": "e68f5265f0bb82d792ff536dcb99d803",
".git/objects/fc/3bb2a7d2606476cc3c3afc884ab8e692c14f3a": "4a0fdb26a052a91b99d6f76c79249895",
".git/refs/heads/main": "399e82a836859579a782f5c76a7c4fee",
".git/refs/remotes/origin/main": "399e82a836859579a782f5c76a7c4fee",
"assets/AssetManifest.bin": "8743c63785a927cbf3fcea6a2c64a04d",
"assets/AssetManifest.bin.json": "bae8e6c0c859f3ff42fc17c4009e73f0",
"assets/AssetManifest.json": "67a250f8d362bc6bc322f2a69be064bc",
"assets/assets/icons/agentIcon.png": "289f9879f977edff7a95c79d7fa2606b",
"assets/assets/icons/bankIcon.png": "f2413eb10b8b67fdba402f5d3ee5fbea",
"assets/assets/icons/gameIcon.png": "4e38db6e8eef4d8c6b8807a52be180a3",
"assets/assets/icons/homeIcon.png": "4376b137129e99031bd47bc7804f5786",
"assets/assets/icons/languageIcon.png": "eaeb7cec837e176cdee08ac4cdca6a21",
"assets/assets/icons/logout.png": "508c820b89f3f5d82a7274f10020cc5d",
"assets/assets/icons/passwordIcon.png": "a59d86a5e7fab3a47c3fc34990732034",
"assets/assets/icons/serviceIcon.png": "234b20af8a47692ec7a555e036bb5da7",
"assets/assets/icons/topup.png": "1645bfa019f49c92791ad7d161639734",
"assets/assets/icons/transactionIcon.png": "38f5ebc2a49d26c00eb455f5ecdcfec2",
"assets/assets/icons/userIcon.png": "aa0ba04d7b5c534acbcf55de2dd51b85",
"assets/assets/icons/walletIcon.png": "49947c50358bc2519d6f991ad8b112a0",
"assets/assets/icons/withdraw.png": "4642a4c27c7dd38183a91401fc440f96",
"assets/assets/images/appLogo.png": "ab1a571d0cf23bec5ffd3041d41c5ceb",
"assets/assets/translations/en-US.json": "ab18a898ef332ffe155d29b21df71b35",
"assets/assets/translations/my-MM.json": "a2bed2fdf86730f4dff4fd25ef0ca582",
"assets/FontManifest.json": "c99eec722742a0e269378256a97fe7cb",
"assets/fonts/MaterialIcons-Regular.otf": "c45cd9a1838db51fab0d7a1bf1fdf0f6",
"assets/fonts/ppMM.ttf": "d7d3b57983918b572e826021a00ebe55",
"assets/NOTICES": "0990f8018e935b0d3523baca2a8b77ab",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "728b2d477d9b8c14593d4f9b82b484f3",
"canvaskit/canvaskit.js.symbols": "bdcd3835edf8586b6d6edfce8749fb77",
"canvaskit/canvaskit.wasm": "7a3f4ae7d65fc1de6a6e7ddd3224bc93",
"canvaskit/chromium/canvaskit.js": "8191e843020c832c9cf8852a4b909d4c",
"canvaskit/chromium/canvaskit.js.symbols": "b61b5f4673c9698029fa0a746a9ad581",
"canvaskit/chromium/canvaskit.wasm": "f504de372e31c8031018a9ec0a9ef5f0",
"canvaskit/skwasm.js": "ea559890a088fe28b4ddf70e17e60052",
"canvaskit/skwasm.js.symbols": "e72c79950c8a8483d826a7f0560573a1",
"canvaskit/skwasm.wasm": "39dd80367a4e71582d234948adc521c0",
"favicon.jpg": "ed2ee7c59b5495ffde61472d42835fa8",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "83d881c1dbb6d6bcd6b42e274605b69c",
"flutter_bootstrap.js": "3c571159a9288f10eea140becfea3f1d",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "3b370fc98e1c53c0cdd35fdc46db311b",
"/": "3b370fc98e1c53c0cdd35fdc46db311b",
"main.dart.js": "fd2f8b51f6ec8233df0f33e8ac6cfbde",
"manifest.json": "cfbcdf2d5285692189d6c34db29fc522",
"README.md": "489876acaf64f1c8c7be51610fcbebf9",
"version.json": "31a5dd4adf90bf23f7724d51bc76c2d5"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
