# Phân tích rủi ro hợp đồng thông minh · Thực tập tại Webacy

[English](README.md) · **Tiếng Việt** · **[Trang web](https://sylvandao.github.io/Webacy/?lang=vi)**

Rủi ro bảo mật nào xuất hiện nhiều nhất trong hợp đồng thông minh, rủi ro nào đi theo cặp, và có thể xếp các hợp đồng vào vài nhóm hồ sơ rủi ro không? Kho mã này trả lời các câu hỏi đó cho 1.093 hợp đồng trên Ethereum, Arbitrum, Polygon và Optimism, mỗi hợp đồng được gán 32 nhãn rủi ro có/không trong chương trình thực tập bốn tuần **Web3 Security Data Analytics** của [Webacy](https://www.webacy.com/) trên nền tảng Extern (tháng 7–8/2024).

![Rủi ro hợp đồng thông minh: loại nào phổ biến, loại nào đi cùng nhau, nhóm hồ sơ nào xuất hiện](assets/solution_vi.png)

## Phát hiện

- **Khai thác (exploitation) là rủi ro phổ biến nhất:** 468 trên 1.093 hợp đồng có nhãn này. Điều đó khớp với tài liệu; kiểm toán, bug bounty, kiểm thử và hợp đồng có thể nâng cấp là các cách phòng vệ thường dùng.
- **Phụ thuộc bên ngoài phổ biến hơn dự kiến:** 316 hợp đồng, đứng thứ ba trong 32 nhãn. Việc dựa vào hợp đồng và dịch vụ bên ngoài ít được tài liệu nhắc tới hơn mức tần suất này cho thấy.
- **Một số rủi ro đi cùng nhau:** thuế mua và thuế bán có hệ số phi 0,71, cặp mạnh nhất trong bộ dữ liệu. Chủ sở hữu ẩn và lừa đảo airdrop đạt 0,33, mối liên hệ vừa phải, đủ để rà soát kỹ hơn nhưng tự nó chưa phải bằng chứng gian lận.
- **Bốn nhóm hồ sơ rủi ro:** phân cụm theo chủ sở hữu ẩn, honeypot và khai thác chia các hợp đồng thành 535 không có rủi ro nào trong ba, 349 chỉ có khai thác, 45 honeypot và 164 hợp đồng có chủ sở hữu ẩn kèm rủi ro hỗn hợp.

Mọi số liệu trên được tính lại từ [`compiled_risk_data.xlsx`](compiled_risk_data.xlsx) và khớp với notebook.

## Cách thực hiện

| Tuần | Nhiệm vụ | Phương pháp |
|---|---|---|
| 1 · Gán nhãn | Đọc báo cáo kiểm toán, blog và diễn đàn hỏi đáp về từng hợp đồng; đánh dấu rủi ro nào trong 32 rủi ro áp dụng | Bảng gán nhãn chung, giải thích bằng văn bản cho từng hợp đồng |
| 2 · Kiểm định | Kiểm tra nhãn do học viên khác gán | Kiểm tra chéo, bộ dữ liệu tổng hợp (1.093 dòng × 38 cột) |
| 3 · Đếm và tương quan | Tần suất từng nhãn, nhãn nào đi cùng nhau | Đếm bằng pandas, hệ số phi cho từng cặp nhãn, biểu đồ cột seaborn |
| 4 · Lập hồ sơ | Gom hợp đồng có mẫu rủi ro giống nhau | Khoảng cách Jaccard trên nhãn nhị phân, phân cụm phân cấp (SciPy), cắt dendrogram thành 4 cụm, heatmap tâm cụm |

## Kỹ năng thể hiện

| Lĩnh vực | Kỹ năng |
|---|---|
| Xử lý dữ liệu | Gán nhãn theo bộ phân loại cố định, kiểm định chéo, kiểm tra dữ liệu bằng pandas |
| Thống kê | Phân tích tần suất, hệ số phi cho biến nhị phân, diễn giải độ mạnh liên hệ mà không cường điệu |
| Học không giám sát | Chọn khoảng cách cho dữ liệu nhị phân (Jaccard, Hamming), phân cụm phân cấp, đọc dendrogram, mô tả cụm |
| Bảo mật Web3 | Các loại rủi ro hợp đồng thông minh: khai thác, honeypot, chủ sở hữu ẩn, thuế giao dịch, tập trung quyền, re-entrancy |
| Truyền đạt | Trình bày phát hiện thành slide và bài trả lời ngắn |

## Tệp

| Tệp | Nội dung |
|---|---|
| [`Frequency_Analysis_of_Smart_Contract_Risks.ipynb`](Frequency_Analysis_of_Smart_Contract_Risks.ipynb) | Tuần 3: tần suất nhãn và biểu đồ cột · [Mở trên Colab](https://colab.research.google.com/github/sylvandao/Webacy/blob/main/Frequency_Analysis_of_Smart_Contract_Risks.ipynb) |
| [`Clustering_Analysis_of_Smart_Contract_Risk_tags.ipynb`](Clustering_Analysis_of_Smart_Contract_Risk_tags.ipynb) | Tuần 4: khoảng cách Jaccard, phân cụm phân cấp, tóm tắt cụm · [Mở trên Colab](https://colab.research.google.com/github/sylvandao/Webacy/blob/main/Clustering_Analysis_of_Smart_Contract_Risk_tags.ipynb) |
| [`compiled_risk_data.xlsx`](compiled_risk_data.xlsx) | Bộ dữ liệu đã gán nhãn |
| [`Key findings.pdf`](Key%20findings.pdf) | Slide: phát hiện về tần suất và tương quan |
| [`Cluster Analysis_Tung Dao_Webacy.pdf`](Cluster%20Analysis_Tung%20Dao_Webacy.pdf) | Slide: phân tích cụm |
| [`Result.txt`](Result.txt) · [`Result Interpretation.txt`](Result%20Interpretation.txt) | Bài trả lời viết cho tuần 3 và 4 (tiếng Anh) |
| [`tools/`](tools/) | Mã nguồn hình tóm tắt (`python tools/render_synthesis.py`, cần Chrome) và kiểm tra trang web (`python tools/check_site.py`) |
| [`docs/`](docs/) | Trang web, do GitHub Pages phục vụ |

## Ghi chú về phương pháp

- Đây là bộ dữ liệu thực hành do học viên gán nhãn. Số liệu mô tả bộ dữ liệu này, không đại diện cho toàn bộ Web3.
- Phân cụm chỉ dùng ba trong 32 nhãn, nên "không có rủi ro nào trong ba" không có nghĩa là "không có rủi ro".
- Ma trận liên kết dùng phương pháp Ward trên khoảng cách Jaccard. Ward giả định khoảng cách Euclid, nên average hoặc complete linkage phù hợp chặt chẽ hơn với Jaccard; khoảng cách Hamming là lựa chọn hợp lý khi mọi nhãn có trọng số như nhau.
