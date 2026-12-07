/* 姓名：杨紫涵 | 学号：24001010129 | 微博模仿 - 移动端适配脚本 */
(function () {

  var pages = [
    { file: 'index.html', name: '首页', icon: 'icon-shouyechangguishouye' },
    { file: 'hot.html', name: '热搜', icon: 'icon-remen' },
    { file: 'news.html', name: '新闻', icon: 'icon-diqiu' },
    { file: 'discover.html', name: '发现', icon: 'icon-sousuo' },
    { file: 'messages.html', name: '消息', icon: 'icon-xiaoxi' },
    { file: 'me.html', name: '我的', icon: 'icon-wode' }
  ];

  var currentFile = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  function injectMobileNavBtn() {
    var topbarInner = document.querySelector('.yz_topbar_inner');
    if (!topbarInner || topbarInner.querySelector('.yz_mobile_nav_btn')) return;
    var btn = document.createElement('div');
    btn.className = 'yz_mobile_nav_btn';
    btn.innerHTML = '☰';
    btn.title = '菜单';
    topbarInner.insertBefore(btn, topbarInner.firstChild);
  }

  function injectSearchToggle() {
    var topActions = document.querySelector('.yz_top_actions');
    var searchBox = document.querySelector('.yz_topsearch');
    if (!topActions || !searchBox) return;
    if (topActions.querySelector('.yz_mobile_search_btn')) return;

    var searchBtn = document.createElement('div');
    searchBtn.className = 'yz_mobile_search_btn';
    searchBtn.innerHTML = '🔍';
    searchBtn.title = '搜索';
    searchBtn.style.cssText =
      'display:none;width:34px;height:34px;border-radius:50%;' +
      'background:var(--yz_panel);border:1px solid var(--yz_line);' +
      'align-items:center;justify-content:center;cursor:pointer;' +
      'color:var(--yz_text);font-size:14px;';

    var publishBtn = topActions.querySelector('#yz_publish_btn');
    if (publishBtn) {
      topActions.insertBefore(searchBtn, publishBtn);
    } else {
      topActions.insertBefore(searchBtn, topActions.firstChild);
    }

    searchBtn.addEventListener('click', function () {
      searchBox.classList.toggle('yz_show');
      if (searchBox.classList.contains('yz_show')) {
        var input = searchBox.querySelector('input');
        if (input) input.focus();
      }
    });

    var style = document.createElement('style');
    style.textContent = '@media(max-width:768px){.yz_mobile_search_btn{display:inline-flex!important;}';
    document.head.appendChild(style);
  }

  function injectSideMenu() {
    if (document.querySelector('.yz_mobile_side_menu')) return;

    var mask = document.createElement('div');
    mask.className = 'yz_mobile_menu_mask';

    var menu = document.createElement('div');
    menu.className = 'yz_mobile_side_menu';

    var closeBtn = document.createElement('div');
    closeBtn.className = 'yz_side_close';
    closeBtn.innerHTML = '✕';

    var ul = document.createElement('ul');
    var allPages = pages.concat([{ file: 'admin.html', name: '后台管理', icon: 'icon-a-088_wenyu' }]);
    allPages.forEach(function (p) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      if (p.file === currentFile) a.className = 'yz_active';
      a.href = p.file;
      a.innerHTML = '<i class="iconfont ' + p.icon + '"></i>' + p.name;
      li.appendChild(a);
      ul.appendChild(li);
    });

    menu.appendChild(closeBtn);
    menu.appendChild(ul);

    document.body.appendChild(mask);
    document.body.appendChild(menu);

    mask.addEventListener('click', closeMenu);
    closeBtn.addEventListener('click', closeMenu);

    var navBtn = document.querySelector('.yz_mobile_nav_btn');
    if (navBtn) {
      navBtn.addEventListener('click', openMenu);
    }

    function openMenu() {
      mask.classList.add('yz_show');
      menu.classList.add('yz_show');
    }
    function closeMenu() {
      mask.classList.remove('yz_show');
      menu.classList.remove('yz_show');
    }
  }

  function injectTabBar() {
    if (document.querySelector('.yz_mobile_tabbar')) return;

    var tabbar = document.createElement('nav');
    tabbar.className = 'yz_mobile_tabbar';
    var ul = document.createElement('ul');

    pages.forEach(function (p) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      if (p.file === currentFile) a.className = 'yz_active';
      a.href = p.file;
      a.innerHTML = '<i class="iconfont ' + p.icon + '"></i><span>' + p.name + '</span>';
      li.appendChild(a);
      ul.appendChild(li);
    });

    tabbar.appendChild(ul);
    document.body.appendChild(tabbar);
  }

  function init() {
    injectMobileNavBtn();
    injectSearchToggle();
    injectSideMenu();
    injectTabBar();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
