(() => {
    const main = document.querySelector('main');
    const nav = document.querySelector('header nav');
    const lienhe = document.querySelector('#lienhe');
    const guide = document.querySelector('#huongdan');

    if (!main || !nav || !lienhe || document.querySelector('#congdong')) {
        return;
    }

    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'assets/upgrade.css';
    document.head.appendChild(css);

    if (guide) {
        guide.innerHTML = `
            <div class="guide-page">
                <div class="guide-page__head">
                    <p class="guide-page__eyebrow">Hướng dẫn</p>
                    <h2>Hướng dẫn cài đặt AOV</h2>
                    <p>Chọn hướng dẫn phù hợp với phương pháp cài bạn đang sử dụng.</p>
                </div>
                <div class="guide-page__grid">
                    <a class="guide-card" href="https://khogamefree.com/guides/huong-dan-cai-tipa-bang-trollstore" target="_self">
                        <span class="guide-card__number">01</span>
                        <img class="guide-card__icon" src="assets/guides/trollstore.webp" alt="Hướng dẫn cài TIPA bằng TrollStore">
                        <strong>Hướng dẫn cài TIPA bằng TrollStore</strong>
                        <span class="guide-card__action">Xem hướng dẫn →</span>
                    </a>
                    <a class="guide-card" href="https://khogamefree.com/guides/huong-dan-su-dung-esgin" target="_self">
                        <span class="guide-card__number">02</span>
                        <img class="guide-card__icon" src="assets/guides/esign-basic.jpg" alt="Hướng dẫn sử dụng ESign cơ bản">
                        <strong>Hướng dẫn sử dụng ESign cơ bản</strong>
                        <span class="guide-card__action">Xem hướng dẫn →</span>
                    </a>
                    <a class="guide-card" href="https://khogamefree.com/guides/huong-dan-cai-esgin" target="_self">
                        <span class="guide-card__number">03</span>
                        <img class="guide-card__icon" src="assets/guides/esign-app.jpg" alt="Hướng dẫn cài đặt app ESign">
                        <strong>Hướng dẫn cài đặt app ESign</strong>
                        <span class="guide-card__action">Xem hướng dẫn →</span>
                    </a>
                </div>
            </div>
        `;
    }

    const breadcrumb = document.createElement('nav');
    breadcrumb.className = 'site-breadcrumb';
    breadcrumb.setAttribute('aria-label', 'Breadcrumb');
    breadcrumb.innerHTML = `
        <a class="site-breadcrumb__root" href="#trangchu">
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 5h16v11H4zM8 20h8M12 16v4"></path>
            </svg>
            <span>Trang chủ</span>
        </a>
        <span class="site-breadcrumb__chevron" aria-hidden="true">›</span>
        <span class="site-breadcrumb__current">Trang chủ</span>
    `;
    document.querySelector('header').insertAdjacentElement('afterend', breadcrumb);

    const section = document.createElement('section');
    section.id = 'congdong';
    section.className = 'trang berux-upgrade';
    section.innerHTML = `
        <div class="berux-upgrade__head">
            <p class="berux-upgrade__eyebrow">Cộng đồng BeruXBoss</p>
            <h2 class="berux-upgrade__title">Nguồn thông tin nhanh và an toàn</h2>
            <p class="berux-upgrade__copy">Truy cập đúng kênh chính thức, nhận hướng dẫn và kết nối với cộng đồng mà không phải tìm kiếm lung tung.</p>
        </div>
        <div class="berux-upgrade__grid">
            <a class="berux-upgrade__card" href="https://lienquan.garena.vn/" target="_blank" rel="noopener">
                <img class="berux-upgrade__icon" src="assets/icons/intro1.svg" alt="">
                <h3>Tải game chính thức</h3>
                <p>Mở trang Garena để tải Liên Quân Mobile từ nguồn chính thức.</p>
                <span class="berux-upgrade__action">Tải ngay →</span>
            </a>
            <a class="berux-upgrade__card" href="#huongdan">
                <img class="berux-upgrade__icon" src="assets/icons/intro2.svg" alt="">
                <h3>Hướng dẫn an toàn</h3>
                <p>Đọc cách tải game, bảo vệ tài khoản và tránh nguồn không tin cậy.</p>
                <span class="berux-upgrade__action">Xem hướng dẫn →</span>
            </a>
            <a class="berux-upgrade__card" href="https://t.me/BeruxAov" target="_blank" rel="noopener">
                <img class="berux-upgrade__icon" src="assets/icons/group.svg" alt="">
                <h3>Nhóm Telegram</h3>
                <p>Tham gia cộng đồng để trao đổi, nhận thông báo và hỏi đáp.</p>
                <span class="berux-upgrade__action">Tham gia →</span>
            </a>
        </div>
    `;
    main.insertBefore(section, lienhe);

    const patchSection = document.createElement('section');
    patchSection.id = 'aov3105';
    patchSection.className = 'trang berux-patch';
    patchSection.innerHTML = `
        <article class="berux-patch__hero">
            <img class="berux-patch__image" src="BeruXBoss.jpg" alt="BeruXBoss AOV">
            <div class="berux-patch__body">
                <div class="berux-patch__title-row">
                    <h2>AOV 3105</h2>
                    <span class="berux-patch__tag">No-key</span>
                </div>
                <p class="berux-patch__subtitle">Patch AOV dành cho iOS 14+ · arm64 · bản chưa ký</p>
                <div class="berux-patch__chips">
                    <span>iOS</span>
                    <span>IPA</span>
                    <span>Liên Quân Mobile iOS</span>
                </div>
                <div class="berux-patch__stats">
                    <div><small>Cập nhật</small><strong>24/12/2026</strong></div>
                    <div><small>Trạng thái</small><strong>Sẵn sàng tải</strong></div>
                </div>
                <a class="berux-patch__download" href="https://beruxboss.store/ipa/BeruXBoss.ipa" download="BeruXBoss.ipa" target="_self">
                    <span aria-hidden="true">↓</span> Tải ngay
                </a>
                <div class="berux-patch__actions">
                    <a href="https://t.me/BeruxAov" target="_blank" rel="noopener">Lấy key miễn phí</a>
                    <a href="#huongdan">Hướng dẫn cài</a>
                </div>
                <div class="berux-patch__hash">
                    SHA256: 6634315ed5245f227cbccf4268de55403f104c39392861ca094a01c0bb5c9376
                </div>
            </div>
        </article>
    `;
    main.insertBefore(patchSection, lienhe);

    const link = document.createElement('a');
    link.href = '#congdong';
    link.textContent = 'Cộng đồng';
    nav.insertBefore(link, nav.querySelector('a[href="#lienhe"]'));

    const patchLink = document.createElement('a');
    patchLink.href = '#aov3105';
    patchLink.textContent = 'Tải Patch AOV';
    patchLink.addEventListener('click', (event) => {
        event.preventDefault();
        document.querySelectorAll('nav a').forEach((item) => {
            item.classList.remove('bat');
        });
        patchLink.classList.add('bat');
        history.pushState(null, '', '#aov3105');
        showPatch();
        updateBreadcrumb();
    });
    nav.insertBefore(patchLink, nav.querySelector('a[href="#lienhe"]'));

    const showCommunity = () => {
        if (location.hash !== '#congdong') {
            return;
        }

        document.querySelectorAll('.trang').forEach((page) => {
            page.classList.toggle('hien', page.id === 'congdong');
        });
        document.querySelectorAll('nav a').forEach((item) => {
            item.classList.toggle('bat', item.hash === '#congdong');
        });
    };

    window.addEventListener('hashchange', showCommunity);

    const showPatch = () => {
        if (location.hash !== '#aov3105') {
            return;
        }

        document.querySelectorAll('.trang').forEach((page) => {
            page.classList.toggle('hien', page.id === 'aov3105');
        });
        document.querySelectorAll('nav a').forEach((item) => {
            item.classList.remove('bat');
        });
        patchLink.classList.add('bat');
        scrollTo(0, 0);
    };

    const updateBreadcrumb = () => {
        const labels = {
            trangchu: 'Trang chủ',
            congdong: 'Cộng đồng',
            aov3105: 'Tải Patch AOV',
            lienhe: 'Liên hệ',
            huongdan: 'Hướng dẫn'
        };
        const id = location.hash.slice(1) || 'trangchu';
        const current = breadcrumb.querySelector('.site-breadcrumb__current');
        current.textContent = labels[id] || labels.trangchu;
        breadcrumb.hidden = id === 'trangchu';

        const root = breadcrumb.querySelector('.site-breadcrumb__root');
        root.classList.toggle('site-breadcrumb__root--active', id === 'trangchu');
    };

    window.addEventListener('hashchange', showPatch);
    window.addEventListener('hashchange', updateBreadcrumb);
    window.addEventListener('popstate', () => {
        showCommunity();
        showPatch();
        updateBreadcrumb();
    });
    showCommunity();
    showPatch();
    updateBreadcrumb();
})();
