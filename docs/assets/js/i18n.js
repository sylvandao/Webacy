/* Bilingual EN / VI. English lives in the HTML; Vietnamese for [data-i18n]
 * elements is below. All strings are authored here (trusted).
 */
(function () {
  const VI = {
    'brand.sub': '/ Rủi ro hợp đồng thông minh', 'nav.portfolio': 'Danh mục', 'nav.about': 'Giới thiệu', 'nav.back': '← Sylvan Dao · Danh mục',
    'nav.all': '← Tất cả phân tích', 'nav.here': '/ Rủi ro hợp đồng thông minh', 'toc.title': 'Trên trang này',
    'list.title': 'Phân tích rủi ro hợp đồng thông minh',
    'list.intro': 'Rủi ro bảo mật nào xuất hiện nhiều nhất trong hợp đồng thông minh, rủi ro nào đi theo cặp, và có thể xếp các hợp đồng vào vài nhóm hồ sơ rủi ro không? Ba phân tích trên 1.093 hợp đồng đã gán nhãn, từ chương trình thực tập Web3 Security Data Analytics của Webacy.',
    'ov.title': 'Tổng quan', 'ov.sub': 'Thực tập Webacy trên Extern · tháng 7–8/2024 · 4 tuần · Python',
    'ov.cap': 'Cả chương trình trên một trang: bốn bước, mười nhãn rủi ro phổ biến nhất và các phát hiện. Bấm để phóng to.',
    'an.title': 'Phân tích', 'an.sub': 'Ba câu hỏi, một bộ dữ liệu. Mở từng phân tích để xem phương pháp, kết quả và hình.',
    'a1.t': 'Rủi ro nào phổ biến nhất?', 'a1.tag': 'Tần suất 32 nhãn · pandas · seaborn',
    'a2.t': 'Rủi ro nào đi cùng nhau?', 'a2.tag': 'Hệ số phi cho mọi cặp nhãn',
    'a3.t': 'Nhóm hồ sơ rủi ro nào xuất hiện?', 'a3.tag': 'Khoảng cách Jaccard · Phân cụm phân cấp · SciPy',
    'ds.title': 'Dữ liệu', 'ds.sub': 'Do học viên gán nhãn trong tuần 1–2, rồi gộp thành một bảng. Mọi số liệu trên trang này được tính lại từ bảng đó.',
    'ds.k1': 'Hợp đồng', 'ds.k2': 'Chuỗi', 'ds.k3': 'Nhãn rủi ro', 'ds.k4': 'Nguồn', 'ds.k5': 'Lưu ý',
    'ds.v3': '32 nhãn có/không mỗi hợp đồng; trung bình 4,7 nhãn là có, và 195 hợp đồng không có nhãn nào',
    'ds.v4': 'Báo cáo kiểm toán, blog và diễn đàn hỏi đáp, kèm phần giải thích bằng văn bản cho từng hợp đồng',
    'ds.v5': 'Bộ dữ liệu thực hành: số liệu mô tả bộ dữ liệu này, không đại diện cho toàn bộ Web3',
    'ds.dl': 'Bộ dữ liệu (XLSX) ↗',
    'tk.title': 'Công cụ', 'tk.data': 'Dữ liệu', 'tk.stats': 'Thống kê', 'tk.ml': 'Phân cụm', 'tk.viz': 'Biểu đồ', 'tk.domain': 'Lĩnh vực',
    'tk.statsv': 'Phân tích tần suất · hệ số phi cho biến nhị phân',
    'tk.mlv': 'Khoảng cách Jaccard và Hamming · phân cụm phân cấp (SciPy) · cắt dendrogram · mô tả tâm cụm',
    'tk.domainv': 'Rủi ro hợp đồng thông minh: khai thác, honeypot, chủ sở hữu ẩn, thuế giao dịch, tập trung quyền, re-entrancy',
    res: 'Kết quả chính', figs: 'Hình', 'l.nb': 'Notebook ↗', 'l.colab': 'Mở trên Colab ↗', 'l.kf': 'Slide (PDF)', 'l.ca': 'Slide (PDF)', 'l.ans': 'Bài trả lời viết ↗',

    'a1.eye': 'Tuần 3 · Tần suất', 'a1.h': 'Rủi ro nào phổ biến nhất?',
    'a1.lead': 'Mỗi hợp đồng có 32 nhãn có/không. Đếm số lần "có" của từng nhãn cho ra thứ hạng rủi ro, và so thứ hạng đó với tài liệu bảo mật cho thấy bộ dữ liệu này khác ở đâu.',
    'a1.res': '<li><b>468 trên 1.093</b> hợp đồng có nhãn khai thác, rủi ro phổ biến nhất. Kiểm toán, bug bounty và kiểm thử là các cách phòng vệ thường dùng.</li><li><b>Phụ thuộc bên ngoài đứng thứ ba</b> (316), cao hơn mức tài liệu thường quan tâm.</li><li><b>4,7 nhãn</b> mỗi hợp đồng trung bình; 195 hợp đồng không có nhãn nào.</li>',
    'a1.c1': 'Notebook: số hợp đồng bị gắn từng nhãn trong 32 nhãn rủi ro.',
    'a1.c2': 'Slide: vì sao phụ thuộc bên ngoài nổi bật, và điều gì có thể giải thích.',

    'a2.eye': 'Tuần 3 · Tương quan', 'a2.h': 'Rủi ro nào đi cùng nhau?',
    'a2.lead': 'Với hai nhãn có/không, hệ số phi đo mức hai nhãn cùng xuất hiện trên một hợp đồng nhiều hơn ngẫu nhiên bao nhiêu: 0 là không liên quan, 1 là luôn đi cùng nhau. Hệ số được tính cho mọi cặp trong 32 nhãn.',
    'a2.res': '<li><b>0,71</b> giữa thuế mua và thuế bán, cặp mạnh nhất: hợp đồng đánh thuế một chiều giao dịch thường đánh thuế cả hai chiều.</li><li><b>0,60</b> giữa giới hạn chống cá voi có thể sửa và độ trượt giá có thể sửa: các quyền kiểm soát giới hạn giao dịch của chủ sở hữu đi cùng nhau.</li><li><b>0,33</b> giữa chủ sở hữu ẩn và lừa đảo airdrop: mối liên hệ vừa phải, đáng rà soát chứ chưa phải bằng chứng gian lận.</li>',
    'a2.c1': 'Slide: hệ số phi giữa các nhãn rủi ro, cạnh phát hiện về thuế mua và thuế bán.',
    'a2.c2': 'Slide: đọc mối liên hệ giữa chủ sở hữu ẩn và lừa đảo airdrop một cách thận trọng.',

    'a3.eye': 'Tuần 4 · Phân cụm', 'a3.h': 'Nhóm hồ sơ rủi ro nào xuất hiện?',
    'a3.lead': 'Ba nhãn (chủ sở hữu ẩn, honeypot, khai thác) biến mỗi hợp đồng thành một vector có/không ngắn. Khoảng cách Jaccard so sánh các vector, phân cụm phân cấp dựng dendrogram, và cắt ở khoảng cách 5 cho ra bốn nhóm.',
    'a3.res': '<li><b>535</b> hợp đồng không có rủi ro nào trong ba.</li><li><b>349</b> chỉ có khai thác.</li><li><b>45</b> honeypot, 56% trong số đó cũng có nhãn khai thác.</li><li><b>164</b> chủ sở hữu ẩn kèm rủi ro hỗn hợp: 30% honeypot, 57% khai thác.</li>',
    'a3.c1': 'Dendrogram của 1.093 hợp đồng.', 'a3.c2': 'Số hợp đồng mỗi cụm.', 'a3.c3': 'Tỷ lệ từng rủi ro trong mỗi cụm.',
    'a3.note': 'Ghi chú phương pháp: liên kết dùng phương pháp Ward, vốn giả định khoảng cách Euclid; average hoặc complete linkage phù hợp chặt chẽ hơn với Jaccard, và khoảng cách Hamming là lựa chọn hợp lý khi mọi nhãn có trọng số như nhau. Chỉ dùng ba nhãn, nên "không có rủi ro nào trong ba" không có nghĩa là "không có rủi ro".',
    'footer.note': 'Bài thực tập cho Webacy, công bố kèm notebook, slide và dữ liệu. Lưu trữ miễn phí trên GitHub Pages.',
  };

  const DYN = {
    en: { prev: 'Previous', next: 'Next' },
    vi: { prev: 'Trước', next: 'Tiếp' },
  };

  const originals = new Map();
  let lang = 'en';

  function apply(next) {
    lang = next === 'vi' ? 'vi' : 'en';
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (!originals.has(el)) originals.set(el, el.innerHTML);
      el.innerHTML = lang === 'vi' && VI[key] ? VI[key] : originals.get(el);
    });
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    try { localStorage.setItem('lang', lang); } catch (e) {}
    const url = new URL(location.href);
    if (lang === 'vi') url.searchParams.set('lang', 'vi'); else url.searchParams.delete('lang');
    history.replaceState(null, '', url);
    document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }

  window.I18N = {
    t: (k) => (DYN[lang] && DYN[lang][k]) || DYN.en[k] || k,
    get lang() { return lang; },
    set: apply,
  };

  document.addEventListener('DOMContentLoaded', () => {
    const param = new URLSearchParams(location.search).get('lang');
    let saved = null; try { saved = localStorage.getItem('lang'); } catch (e) {}
    document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => apply(b.dataset.lang)));
    apply(param || saved || (navigator.language || '').toLowerCase().startsWith('vi') && 'vi' || 'en');

    const themeBtn = document.getElementById('theme');
    themeBtn.addEventListener('click', () => {
      const cur = document.documentElement.dataset.theme ||
        (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      const next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
      document.dispatchEvent(new CustomEvent('themechange'));
    });
    document.getElementById('year').textContent = new Date().getFullYear();
  });
})();
