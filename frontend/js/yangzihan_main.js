/* 姓名：杨紫涵 | 学号：24001010129 | 微博模仿 - 通用交互效果 */
(function () {

  /* 效果 1：回到顶部按钮 */
  function yzInitBackTop() {
    var btn = document.createElement('div');
    btn.className = 'yz_back_top';
    btn.innerHTML = '↑';
    btn.title = '回到顶部';
    document.body.appendChild(btn);
    window.addEventListener('scroll', function () {
      if (window.scrollY > 300) btn.classList.add('yz_show');
      else btn.classList.remove('yz_show');
    });
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* 效果 2：搜索防抖 */
  function yzInitSearch() {
    var input = document.getElementById('yz_topsearch_input');
    if (!input) return;
    var timer = null;
    input.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        var v = input.value.trim();
        if (v.length >= 1) {
          location.href = 'search.html?q=' + encodeURIComponent(v);
        }
      }, 600);
    });
  }

  /* 效果 3：模态框（发布微博） */
  function yzInitPublishModal() {
    var btn = document.getElementById('yz_publish_btn');
    if (!btn) return;
    var mask = document.createElement('div');
    mask.className = 'yz_modal_mask';
    mask.innerHTML =
      '<div class="yz_modal">' +
        '<h3>发布一条微博</h3>' +
        '<textarea id="yz_publish_text" placeholder="分享你此刻的想法..."></textarea>' +
        '<div class="yz_modal_actions">' +
          '<button class="yz_btn_ghost" id="yz_publish_ai">AI 生成文案</button>' +
          '<button class="yz_btn_ghost" id="yz_publish_draft">存草稿</button>' +
          '<button class="yz_btn_ghost" id="yz_publish_cancel">取消</button>' +
          '<button class="yz_btn_primary" id="yz_publish_submit">发布</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(mask);

    btn.addEventListener('click', function () { mask.classList.add('yz_show'); });
    mask.addEventListener('click', function (e) { if (e.target === mask) mask.classList.remove('yz_show'); });
    document.getElementById('yz_publish_cancel').addEventListener('click', function () { mask.classList.remove('yz_show'); });

    /* LLM 调用：根据提示词生成微博文案 */
    document.getElementById('yz_publish_ai').addEventListener('click', async function () {
      var aiBtn = this;
      var ta = document.getElementById('yz_publish_text');
      var promptText = ta.value.trim() || '写一条分享日常生活的微博，轻松口语化，100 字以内';
      aiBtn.disabled = true;
      aiBtn.textContent = '生成中...';
      try {
        var resp = await fetch('/api/ai/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt: promptText })
        });
        var result = await resp.json();
        console.log('[AI 生成]', result);
        if (result.code === 0) {
          ta.value = result.data.text;
        } else {
          alert(result.msg || 'AI 生成失败');
        }
      } catch (err) {
        console.error(err);
        alert('AI 调用失败，请检查后端配置');
      } finally {
        aiBtn.disabled = false;
        aiBtn.textContent = 'AI 生成文案';
      }
    });
    document.getElementById('yz_publish_submit').addEventListener('click', async function () {
      var text = document.getElementById('yz_publish_text').value.trim();
      if (!text) return;
      var me = yz_getUser();
      if (!me) { alert('请先登录后再发布'); location.href = 'login.html'; return; }
      try {
        var data = await yz_api_post('/api/post', { content: text });
        mask.classList.remove('yz_show');
        document.getElementById('yz_publish_text').value = '';
        if (typeof yzOnPostPublished === 'function') yzOnPostPublished(data);
        alert('发布成功！刷新页面查看');
      } catch (err) { alert('发布失败：' + err.message); }
    });
    /* 存草稿 */
    document.getElementById('yz_publish_draft').addEventListener('click', async function () {
      var text = document.getElementById('yz_publish_text').value.trim();
      if (!text) { alert('草稿内容不能为空'); return; }
      var me = yz_getUser();
      if (!me) { alert('请先登录'); location.href = 'login.html'; return; }
      try {
        await yz_api_post('/api/draft', { content: text });
        mask.classList.remove('yz_show');
        document.getElementById('yz_publish_text').value = '';
        alert('草稿已保存，可在「我的 - 草稿箱」查看');
      } catch (err) { alert('保存草稿失败：' + err.message); }
    });
  }

  /* 效果 4：点赞 + 动画 */
  function yzInitLike() {
    document.addEventListener('click', async function (e) {
      var el = e.target.closest('[data-like]');
      if (!el) return;
      var id = el.getAttribute('data-like');
      if (!id) return;
      try {
        var data = await yz_api_post('/api/post/' + id + '/like');
        el.classList.add('yz_liked', 'yz_like_anim');
        setTimeout(function () { el.classList.remove('yz_like_anim'); }, 400);
        var num = el.querySelector('.yz_like_num');
        if (num) num.textContent = yz_num(data.likes);
      } catch (err) { console.error(err); }
    });
  }

  /* 效果 4.5：收藏/取消收藏 */
  function yzInitFavorite() {
    document.addEventListener('click', async function (e) {
      var el = e.target.closest('[data-fav]');
      if (!el) return;
      var id = parseInt(el.getAttribute('data-fav'));
      if (!id) return;
      var me = yz_getUser();
      if (!me) { alert('请先登录后再收藏'); location.href = 'login.html'; return; }
      var wasFav = el.classList.contains('yz_faved');
      el.classList.add('yz_fav_toggling');
      try {
        if (wasFav) {
          await yz_api_del('/api/favorite/' + id);
          el.classList.remove('yz_faved');
        } else {
          await yz_api_post('/api/favorite', { post_id: id });
          el.classList.add('yz_faved');
        }
      } catch (err) { console.error('[收藏]', err); }
      finally { el.classList.remove('yz_fav_toggling'); }
    });
  }

  /* 效果 4.6：收藏状态初始化（当前页面所有微博卡片） */
  async function yzInitFavoriteState() {
    var me = yz_getUser();
    if (!me) return;
    var cards = document.querySelectorAll('[data-fav]');
    if (!cards.length) return;
    var ids = [];
    var map = {};
    cards.forEach(function (el) {
      var id = el.getAttribute('data-fav');
      if (id && ids.indexOf(id) === -1) { ids.push(id); map[id] = el; }
    });
    /* 逐个查询收藏状态（接口支持批量的话后续可优化） */
    for (var i = 0; i < ids.length; i++) {
      try {
        var data = await yz_api_get('/api/favorite/check/' + ids[i]);
        if (data.favorited && map[ids[i]]) map[ids[i]].classList.add('yz_faved');
      } catch (err) { /* 忽略单条失败 */ }
    }
  }

  /* 效果 5：微博卡片展开/收起 */
  function yzInitPostCollapse() {
    document.addEventListener('click', function (e) {
      var el = e.target.closest('.yz_post_content.yz_collapsed');
      if (!el) return;
      el.classList.remove('yz_collapsed');
    });
  }

  /* 效果 6：平滑滚动锚点 */
  function yzInitSmoothAnchor() {
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        if (id.length < 2) return;
        var target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* 效果 7：骨架屏加载 */
  function yzMakeSkeleton(html) {
    var wrap = document.createElement('div');
    wrap.innerHTML = html;
    wrap.querySelectorAll('*').forEach(function (el) {
      if (el.children.length === 0) el.classList.add('yz_skeleton');
    });
    return wrap;
  }

  /* 效果 8：Tab 切换 */
  function yzInitTabs() {
    document.addEventListener('click', function (e) {
      var tab = e.target.closest('.yz_tab');
      if (!tab) return;
      var group = tab.closest('.yz_tabs');
      if (!group) return;
      group.querySelectorAll('.yz_tab').forEach(function (t) { t.classList.remove('yz_tab_active'); });
      tab.classList.add('yz_tab_active');
      var target = tab.getAttribute('data-target');
      if (target) {
        var parent = group.parentElement;
        parent.querySelectorAll('[data-tab-pane]').forEach(function (p) {
          if (p.getAttribute('data-tab-pane') === target) p.classList.remove('yz_hide');
          else p.classList.add('yz_hide');
        });
      }
    });
  }

  /* 效果 9：登录状态保持（localStorage） */
  function yzInitLoginState() {
    if (document.getElementById('yangzihan_login_form') || document.getElementById('yangzihan_register_form')) return;
    if (document.getElementById('yangzihan_logout_btn')) return;
    var actions = document.querySelector('.yz_top_actions');
    if (!actions || actions.querySelector('.yz_login_chip')) return;
    var token = localStorage.getItem('yangzihan_token');
    var chip = document.createElement('a');
    chip.className = 'yz_login_chip';
    chip.style.cssText = 'font-size:12px;color:var(--yz_muted);border:1px solid var(--yz_line);border-radius:16px;padding:6px 14px;text-decoration:none';
    if (token) {
      var user = null;
      try { user = JSON.parse(localStorage.getItem('yangzihan_user') || 'null'); } catch (e) {}
      chip.textContent = '退出';
      chip.title = user ? (user.nickname || user.username) : '退出登录';
      chip.href = 'javascript:void(0)';
      chip.addEventListener('click', function () {
        localStorage.removeItem('yangzihan_token');
        localStorage.removeItem('yangzihan_user');
        location.reload();
      });
    } else {
      chip.textContent = '登录';
      chip.href = 'login.html';
    }
    actions.appendChild(chip);
  }

  /* 初始化所有效果 */
  document.addEventListener('DOMContentLoaded', function () {
    yzInitBackTop();
    yzInitSearch();
    yzInitPublishModal();
    yzInitLike();
    yzInitFavorite();
    yzInitPostCollapse();
    yzInitSmoothAnchor();
    yzInitTabs();
    yzInitLoginState();
    /* 首页渲染完微博后调用收藏状态初始化 */
    setTimeout(yzInitFavoriteState, 500);
  });

})();