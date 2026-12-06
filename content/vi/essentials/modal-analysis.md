---
description: "Tần số dao động riêng và dạng dao động trong EduBeam: chuyển sang phân tích dao động riêng, đặt khối lượng tập trung và khối lượng dọc phần tử, rồi đọc các dạng dao động, tần số và chu kỳ của chúng."
source: site
---

# Phân tích dao động riêng

Một kết cấu bị đẩy rồi thả ra sẽ dao động theo cách riêng của nó: ở những **tần số dao động riêng** nhất định, mỗi tần số có một **dạng dao động** riêng. Phân tích dao động riêng tìm ra chúng. Phân tích này dùng cùng mô hình với phân tích tĩnh, cùng các nút, phần tử, gối tựa và khớp, nhưng thay cho tải trọng, nó cần **khối lượng**: thứ dao động là thứ có khối lượng.

::model-figure{caption="Khối lượng 500 kg trên dầm công xôn dài 3 m: dạng dao động thứ nhất, f = 9,939 Hz"}
---
nodes: { A: [0, 0], B: [3, 0] }
supports: { A: fixed }
members: [[A, B]]
loads:
  - { node: B, mass: 500 }
mode: 1
show: [nodeLabels, dimensions]
---
::

## Chuyển sang Dao động riêng {#switch}

Bộ chọn ở góc trên bên phải vùng hiển thị, cạnh các nút vừa màn hình, căn giữa và ⚙, chuyển giữa **Tĩnh tuyến tính** và **Dao động riêng**. Mô hình không thay đổi gì: lực ở lại trong phân tích tĩnh, khối lượng ở lại trong phân tích dao động riêng, và mỗi phân tích chỉ hiển thị phần của mình. Bạn có thể chuyển qua lại bao nhiêu lần tùy thích.

[Liên kết chia sẻ](/vi/essentials/import-export) tạo trong chế độ Dao động riêng sẽ mở ở chế độ Dao động riêng. Liên kết đó kết thúc bằng `&analysis=modal`; liên kết không có tham số này, trong đó có mọi liên kết tạo trước khi có phân tích dao động riêng, sẽ mở ở chế độ Tĩnh tuyến tính.

## Khối lượng {#masses}

| Khối lượng | Đơn vị | Tác dụng lên |
| --- | --- | --- |
| **Khối lượng nút** | kg | một nút: khối lượng tập trung, chẳng hạn một máy móc hoặc khối lượng sàn quy về một nút |
| **Khối lượng phần tử** | kg/m | toàn bộ một phần tử: khối lượng phân bố đều dọc theo phần tử, chẳng hạn khối lượng bản thân của thanh hoặc một sàn mà thanh đỡ |

Có ba cách đặt khối lượng, tất cả đều trong chế độ Dao động riêng:

- **công cụ tải trọng** trên thanh công cụ bên trái, ở chế độ Dao động riêng hiện hình quả cân: menu của nó có **Khối lượng nút** và **Khối lượng phần tử**. Nhập giá trị, rồi nhấp vào các nút hoặc phần tử cần đặt;
- nhấp, nhấp chuột phải hoặc chạm vào một nút → **Thêm khối lượng nút**, hoặc vào một phần tử → **Thêm khối lượng phần tử**;
- dấu **+** trên hàng của nút hoặc phần tử trong thẻ *Nút* và *Phần tử*.

Ở chế độ Dao động riêng, thẻ *Tải trọng* liệt kê các khối lượng. Đổi nút hoặc phần tử và giá trị của một khối lượng ngay trong bảng, như với tải trọng tĩnh; biểu tượng thùng rác xóa nó. Khối lượng được vẽ màu cam, mỗi khối lượng kèm giá trị. Công tắc **Khối lượng** trong tùy chọn hiển thị ẩn chúng đi.

### Khối lượng có nghĩa là gì {#what-a-mass-means}

Khối lượng là quán tính, không phải tải trọng. Nó không có phương: khối lượng nút cản gia tốc theo x và theo z như nhau, không có trọng lực để đặt và không có gì hướng xuống. Khối lượng âm hoặc bằng không không được chấp nhận.

Vật liệu không đóng góp khối lượng nào. Khối lượng riêng của vật liệu không được dùng, nên một thanh không có khối lượng bản thân cho đến khi bạn gán cho nó. Với thép IPE 200, khối lượng phần tử đó là $\rho A = 7850 \cdot 28{,}48 \cdot 10^{-4} = 22{,}4$ kg/m. Một sàn 40 kN do khung đỡ tương ứng với khối lượng $40\,000 / 9{,}81 = 4077$ kg, dù bạn đặt nó ở đâu.

Khối lượng tập trung không có quán tính xoay: nó chuyển động cùng nút, nhưng không cản nút xoay.

## Đọc các dạng dao động {#modes}

Khi có khối lượng ở chỗ kết cấu có thể chuyển động, hình vẽ hiện dạng dao động thứ nhất, và **thanh dạng dao động** bên dưới cho biết đó là dạng nào và nó dao động nhanh đến đâu:

![Khung chịu cắt hai tầng ở chế độ Dao động riêng: các khối lượng, dạng dao động thứ nhất và thanh dạng dao động](/screenshots/vi/modal-frame.webp)

| Trên thanh dạng dao động | Ý nghĩa |
| --- | --- |
| ‹ **Dạng 1 / 8** › | dạng đang hiển thị, xếp từ thấp nhất; các mũi tên chuyển qua lại giữa các dạng |
| *f* [Hz] | tần số dao động riêng: số dao động trong một giây |
| *T* [s] | chu kỳ, thời gian của một dao động: $T = 1/f$ |
| *ω* [rad/s] | tần số vòng, $\omega = 2\pi f$, đại lượng dùng trong các phương trình |
| ▶ | cho dạng dao động chuyển động qua lại; lúc đầu nó đứng yên |

Dạng dao động **không có độ lớn riêng**: nó cho biết các phần chuyển động tương đối với nhau ra sao, chứ không cho biết đi xa bao nhiêu. EduBeam vẽ mọi dạng dao động với cùng kích cỡ và không ghi chuyển vị nào lên đó. Công tắc **Dạng dao động** trong tùy chọn hiển thị ẩn nó đi. N, V, M và phản lực thuộc về phân tích tĩnh và không được vẽ ở chế độ Dao động riêng.

Thẻ *Kết quả* có hai bảng, như trong phân tích tĩnh:

- **Các dạng** liệt kê mọi dạng dao động kèm *f*, *T* và *ω*. Nhấp vào một hàng để hiện dạng đó trên hình vẽ.
- **Kết quả tại nút** cho dạng đang hiển thị tại từng nút: $D_x$, $D_z$ và $R_y$, chuẩn hóa để chuyển vị lớn nhất bằng 1. Góc xoay được nhân cùng hệ số đó. Chỉ tỉ lệ giữa các con số là có ý nghĩa.

![Thẻ Kết quả ở chế độ Dao động riêng: bảng Các dạng, mỗi dạng một hàng](/screenshots/vi/modal-results.webp)

Mỗi phương mà một khối lượng có thể chuyển động cho một dạng dao động. Khối lượng nút trên một nút tự do chuyển động theo x và z, nên cho hai dạng; khung ở trên có bốn khối lượng nên có tám dạng. Với nhà hay cầu, chỉ các dạng thấp nhất là đáng quan tâm: ở đây là hai dạng ở 6 và 16 Hz, khi các sàn lắc ngang. Các dạng còn lại, ở hàng trăm Hz trở lên, kéo nén cột và sàn dọc theo trục của chúng.

### Kiểm tra bằng tính tay {#check-by-hand}

Dầm công xôn ở đầu trang có một khối lượng ở đầu tự do. Theo phương vuông góc với dầm, đó là một khối lượng trên lò xo có độ cứng $k = 3EI/L^3$, tức lực làm đầu dầm võng một mét. Với thép của các ví dụ, $EI = 17\,548$ kNm², $L = 3$ m và $m = 500$ kg:

$$
\omega^2 = \frac{k}{m} = \frac{3EI}{mL^3} = \frac{3 \cdot 17\,548\,000}{500 \cdot 3^3} = 3899\ \text{s}^{-2},
$$

nên $\omega = 62{,}45$ rad/s, $f = \omega/2\pi = 9{,}939$ Hz và $T = 0{,}1006$ s: đúng các con số của dạng 1 trên thanh dạng dao động. Dạng 2, ở 1883 Hz, là chính khối lượng đó chuyển động dọc theo dầm, chống lại độ cứng dọc trục $EA/L$. Trang [Ví dụ](/vi/examples/#exercise-mass-on-a-cantilever) có mô hình này và hai mô hình khác để kiểm tra bằng tính tay.

## Mẹo {#tips}

### Chia thanh để có các dạng bậc cao {#divide-members}

Khối lượng tập trung trên một thanh không có khối lượng bản thân là chính xác: thanh chỉ đóng vai trò lò xo. Khối lượng **dọc theo** phần tử thì không. Mỗi phần tử nhận một ma trận khối lượng nhất quán, rất tốt cho dạng thấp nhất nhưng kém chính xác dần với các dạng cao hơn, có bước sóng ngắn hơn phần tử. Hãy chia thanh thành nhiều phần tử để mô tả chúng. Dầm đơn giản dài 6 m, 50 kg/m, bằng thép của các ví dụ:

| Số phần tử | Dạng 1 | Dạng 2 | Dạng 3 |
| --- | --- | --- | --- |
| 1 | 28,69 Hz | 131,5 Hz | |
| 2 | 25,95 Hz | 114,8 Hz | 288,5 Hz |
| 3 | 25,87 Hz | 104,6 Hz | 258,2 Hz |
| 6 | 25,85 Hz | 103,5 Hz | 233,6 Hz |
| chính xác, $\frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{\frac{EI}{\mu}}$ | 25,85 Hz | 103,4 Hz | 232,6 Hz |

Quy tắc kinh nghiệm: hai hoặc ba phần tử cho mỗi nửa sóng của dạng cao nhất mà bạn cần. Để chia một phần tử, nhấp vào nó → **Chia đôi**: cả hai nửa đều giữ khối lượng phần tử của nó.

### Phần không có khối lượng đi theo các khối lượng {#massless-parts}

Nút hoặc phần tử không có khối lượng không phải là vấn đề: nó không có quán tính riêng, nên tại mọi thời điểm nó nằm ở vị trí mà các khối lượng buộc nó phải theo. EduBeam khử nó khỏi bài toán bằng ngưng tụ tĩnh. Bạn chỉ cần khối lượng ở những chỗ kết cấu thực sự có; khung có toàn bộ khối lượng nằm ở các sàn thì không cần khối lượng trên cột.

### Gối tựa, khớp và nút bị giữ cố định {#supports-and-hinges}

Gối tựa và khớp hoạt động như trong phân tích tĩnh. Lực, chuyển vị cưỡng bức và tải nhiệt độ không đóng vai trò gì: phân tích dao động riêng là dao động tự do.

Nút bị giữ theo **cả** x và z thì không thể chuyển động, nên khối lượng nút đặt ở đó sẽ không bao giờ dao động. Công cụ tải trọng không cho đặt khối lượng ở đó.

### Hệ biến hình {#mechanisms}

Kết cấu có thể chuyển động mà không uốn, chẳng hạn một dầm trên hai gối di động, không có độ cứng để kéo nó trở lại. EduBeam báo trường hợp này đúng như trong phân tích tĩnh và không hiện dạng dao động nào cho đến khi bạn thêm gối tựa còn thiếu hoặc bỏ khớp cho phép nó chuyển động.

## Báo cáo và xuất {#report-and-export}

Ở chế độ Dao động riêng, [báo cáo](/vi/essentials/results#results-in-a-report) hiện mô hình cùng các khối lượng, sau đó là từng dạng dao động, tối đa sáu dạng, với *f* và *T* ghi trong tiêu đề. [Xuất hình ảnh](/vi/essentials/import-export) vẽ các khối lượng và dạng dao động đang hiển thị trên màn hình.

## Những gì chưa có {#what-is-not-available}

::div{.limits}
- **Chỉ dao động tự do, không cản.** Không có cản, không có phản ứng dưới tải trọng thay đổi theo thời gian, không có phổ phản ứng.
- **Không lấy khối lượng từ vật liệu.** Hãy thêm khối lượng bản thân của thanh dưới dạng khối lượng phần tử, $\rho A$.
- **Không có quán tính xoay** của khối lượng tập trung.
- **Không xét ảnh hưởng của lực dọc** đến tần số: cột chịu nén dao động như khi không chịu tải.
::
