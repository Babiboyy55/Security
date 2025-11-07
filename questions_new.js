// 100 CÂU HỎI AN TOÀN THÔNG TIN - DỰA 100% TRÊN BÀI GIẢNG PPTX// Database of quiz questions about Information Security (ATTT - An Toàn Thông Tin)

// GV: Nguyễn Kim Tuấn - Phenikaa University// Dựa trên bài giảng của GV: Nguyễn Kim Tuấn - Trường CNTT Phenikaa

// Phù hợp bộ đề thi đại học 50 câu/đề, thang điểm 10// Môn: AN TOÀN VÀ BẢO MẬT THÔNG TIN CSE703004-1-1-25

// Tổng: 100 câu hỏi - Mỗi đề 50 câu - Phù hợp đánh giá sinh viên đại học thang điểm 10

const questions = [

    // BÀI 1: TỔNG QUAN ATTT (1-25)const questions = [

    {id:1,part:"part1",question:"An toàn thông tin (Information Safety) khác An ninh thông tin (Information Security) như thế nào?",options:["Không khác biệt","An toàn TT bảo vệ khỏi sự cố/thiên tai, An ninh TT bảo vệ khỏi tấn công chủ ý","An toàn TT chỉ cho cá nhân","Giống nhau hoàn toàn"],correct:1},    // PHẦN 1: BÀI 1 - TỔNG QUAN VỀ AN TOÀN VÀ BẢO MẬT THÔNG TIN (Câu 1-20)

    {id:2,part:"part1",question:"CIA Triad bao gồm 3 yếu tố nào?",options:["Control, Integration, Authentication","Confidentiality, Integrity, Availability","Certification, Identification, Authorization","Communication, Information, Analysis"],correct:1},    {

    {id:3,part:"part1",question:"Confidentiality (Bảo mật) đảm bảo điều gì?",options:["Hệ thống luôn hoạt động","Chỉ người được ủy quyền truy cập thông tin","Dữ liệu không thay đổi","Xác thực người dùng"],correct:1},        id: 1,

    {id:4,part:"part1",question:"Ví dụ nào vi phạm Integrity (Toàn vẹn)?",options:["Server bị down","Hacker sửa số dư tài khoản ngân hàng","Người không quyền xem file","Hệ thống chậm"],correct:1},        part: "part1",

    {id:5,part:"part1",question:"Tấn công DDoS vi phạm yếu tố nào trong CIA?",options:["Confidentiality","Availability","Integrity","Authentication"],correct:1},        question: "An toàn thông tin (Information Safety) tập trung vào việc bảo vệ thông tin khỏi điều gì?",

    {id:6,part:"part1",question:"AAA là viết tắt của?",options:["Access, Authorization, Accounting","Authentication, Authorization, Accounting","Authorization, Analysis, Auditing","Authentication, Access, Analysis"],correct:1},        options: [

    {id:7,part:"part1",question:"Authentication (Xác thực) trả lời câu hỏi gì?",options:["Người dùng làm gì?","Người dùng là ai?","Được làm gì?","Ở đâu?"],correct:1},            "Chỉ bảo vệ khỏi hacker",

    {id:8,part:"part1",question:"Ví dụ 'Something you have' trong xác thực?",options:["Mật khẩu","Thẻ thông minh, USB token","Vân tay","Tên đăng nhập"],correct:1},            "Bảo vệ khỏi hư hỏng, mất mát, gián đoạn do lỗi kỹ thuật, sự cố tự nhiên hay con người",

    {id:9,part:"part1",question:"Sinh trắc học thuộc yếu tố xác thực nào?",options:["Something you know","Something you are","Something you have","Somewhere you are"],correct:1},            "Chỉ bảo vệ khỏi virus",

    {id:10,part:"part1",question:"Authorization xác định điều gì?",options:["Người dùng là ai","Quyền truy cập tài nguyên nào","Làm gì","Từ đâu"],correct:1},            "Bảo vệ khỏi nhân viên nội bộ"

    {id:11,part:"part1",question:"Accounting/Auditing có chức năng gì?",options:["Phân quyền","Ghi lại và giám sát hoạt động người dùng","Xác thực","Mã hóa"],correct:1},        ],

    {id:12,part:"part1",question:"Vulnerability (Lỗ hổng) là gì?",options:["Mối đe dọa","Điểm yếu có thể bị khai thác","Công cụ tấn công","Chính sách"],correct:1},        correct: 1

    {id:13,part:"part1",question:"Threat khác Vulnerability ở điểm nào?",options:["Giống nhau","Threat là tác nhân gây hại, Vulnerability là điểm yếu","Ngược lại","Không khác"],correct:1},    },

    {id:14,part:"part1",question:"Công thức tính Risk?",options:["Threat + Vulnerability","Likelihood × Impact","Vulnerability / Threat","Impact - Likelihood"],correct:1},    {

    {id:15,part:"part1",question:"Ví dụ Insider Threat?",options:["Hacker từ internet","Nhân viên bán dữ liệu khách hàng","Virus email","DDoS"],correct:1},        id: 2,

    {id:16,part:"part1",question:"Tại sao mật khẩu 123456 nguy hiểm?",options:["Khó nhớ","Dễ bị brute force và dictionary attack","Tốn bộ nhớ","Làm chậm"],correct:1},        part: "part1",

    {id:17,part:"part1",question:"Ví dụ Misconfiguration?",options:["Cài firewall đúng","Database không password, public Internet","Dùng HTTPS","Cập nhật thường xuyên"],correct:1},        question: "Bảo mật thông tin (Information Security) có mục tiêu chính là gì?",

    {id:18,part:"part1",question:"Nguyên tắc Least Privilege?",options:["Cho mọi người admin","Chỉ cấp quyền tối thiểu cần thiết","Không cấp quyền","Cấp ngẫu nhiên"],correct:1},        options: [

    {id:19,part:"part1",question:"Defense in Depth dựa trên?",options:["Một lớp mạnh","Nhiều lớp bảo vệ độc lập chồng lên nhau","Không bảo vệ","Chỉ tầng mạng"],correct:1},            "Tăng tốc độ xử lý dữ liệu",

    {id:20,part:"part1",question:"Tại sao con người là mắt xích yếu nhất?",options:["Không thông minh","Dễ bị lừa social engineering và phishing","Quá chậm","Không cần"],correct:1},            "Bảo vệ thông tin khỏi truy cập trái phép, rò rỉ, giả mạo từ tác nhân xấu",

    {id:21,part:"part1",question:"Security Awareness Training nhằm?",options:["Tăng lương","Nâng cao nhận thức an ninh, tránh phishing","Giảm nhân viên","Tăng tốc"],correct:1},            "Giảm chi phí vận hành",

    {id:22,part:"part1",question:"Phishing khai thác yếu tố nào?",options:["Lỗ hổng phần mềm","Thiếu cảnh giác người dùng","Phần cứng yếu","Mạng chậm"],correct:1},            "Tăng dung lượng lưu trữ"

    {id:23,part:"part1",question:"Ví dụ Social Engineering?",options:["DDoS","Giả IT support gọi xin mật khẩu","SQL Injection","Buffer Overflow"],correct:1},        ],

    {id:24,part:"part1",question:"Zero-day vulnerability nguy hiểm vì?",options:["Đã vá lâu","Lỗ hổng mới chưa có bản vá","Dễ phát hiện","Không ảnh hưởng"],correct:1},        correct: 1

    {id:25,part:"part1",question:"Patch Management là gì?",options:["Xóa phần mềm","Quản lý cập nhật bản vá kịp thời","Mua mới","Tắt hệ thống"],correct:1},    },

        {

    // BÀI 2: MÔ HÌNH BẢO MẬT (26-40)        id: 3,

    {id:26,part:"part1",question:"Bell-LaPadula bảo vệ tính chất nào?",options:["Integrity","Confidentiality","Availability","Non-repudiation"],correct:1},        part: "part1",

    {id:27,part:"part1",question:"'No Read Up' trong Bell-LaPadula?",options:["Không đọc file lớn","Người cấp thấp không đọc cấp cao","Không đọc email","Đọc từ trên xuống"],correct:1},        question: "CIA Triad trong bảo mật thông tin bao gồm các yếu tố nào?",

    {id:28,part:"part1",question:"'No Write Down' ngăn chặn gì?",options:["Không ghi xuống đĩa","Người cấp cao không ghi xuống cấp thấp","Không viết tài liệu","Ghi từ dưới lên"],correct:1},        options: [

    {id:29,part:"part1",question:"Biba bảo vệ điều gì?",options:["Confidentiality","Integrity (Toàn vẹn)","Availability","Authentication"],correct:1},            "Control, Investigation, Analysis",

    {id:30,part:"part1",question:"'No Write Up' trong Biba ngăn?",options:["Ghi file lớn","Dữ liệu độ tin cậy thấp ghi lên cao","Ghi nhanh","Không ghi"],correct:1},            "Confidentiality, Integrity, Availability",

    {id:31,part:"part1",question:"Clark-Wilson đảm bảo toàn vẹn bằng?",options:["Mã hóa","Transaction và separation of duties","Tăng tốc","Giảm người dùng"],correct:1},            "Certification, Integration, Authentication",

    {id:32,part:"part1",question:"Brewer-Nash (Chinese Wall) phù hợp?",options:["Ngân hàng ATM","Tư vấn tránh xung đột lợi ích khách hàng","Trường học","Bệnh viện"],correct:1},            "Communication, Information, Authorization"

    {id:33,part:"part1",question:"DAC cho phép ai quyết định phân quyền?",options:["Chỉ admin","Chủ sở hữu tài nguyên","Tất cả tự do","Không ai"],correct:1},        ],

    {id:34,part:"part1",question:"MAC có đặc điểm gì?",options:["Người dùng tự quyết","Hệ thống kiểm soát theo nhãn, không thay đổi","Không kiểm soát","Chỉ web"],correct:1},        correct: 1

    {id:35,part:"part1",question:"RBAC phân quyền theo?",options:["Tên người dùng","Vai trò/chức vụ","Địa chỉ IP","Thời gian"],correct:1},    },

    {id:36,part:"part1",question:"Ví dụ RBAC?",options:["Mọi người admin","Kế toán truy cập kế toán, Sale không","Không phân quyền","Dùng chung password"],correct:1},    {

    {id:37,part:"part1",question:"ABAC dựa trên?",options:["Chỉ vai trò","Nhiều thuộc tính: người, tài nguyên, môi trường, thời gian","Chỉ mật khẩu","Chỉ IP"],correct:1},        id: 4,

    {id:38,part:"part1",question:"Security Policy là gì?",options:["Phần mềm antivirus","Tập quy tắc bảo vệ thông tin tổ chức","Thiết bị firewall","Giao thức"],correct:1},        part: "part1",

    {id:39,part:"part1",question:"Bước đầu xây dựng chính sách bảo mật?",options:["Mua phần mềm","Khảo sát đánh giá hiện trạng","Thuê chuyên gia","Triển khai ngay"],correct:1},        question: "Tính Confidentiality (Bảo mật) trong CIA đảm bảo điều gì?",

    {id:40,part:"part1",question:"Tại sao cập nhật định kỳ chính sách?",options:["Không cần","Công nghệ và đe dọa thay đổi liên tục","Vì luật","Tốn thời gian"],correct:1},        options: [

                "Hệ thống luôn sẵn sàng 24/7",

    // BÀI 3: MẬT MÃ (41-65)            "Dữ liệu không bị thay đổi",

    {id:41,part:"part2",question:"Cryptography nghiên cứu về?",options:["Lập trình","Kỹ thuật biến đổi thông tin bảo vệ","Thiết kế phần cứng","Quản lý mạng"],correct:1},            "Chỉ người được phép mới truy cập thông tin",

    {id:42,part:"part2",question:"Plaintext là gì?",options:["Văn bản mã hóa","Văn bản gốc chưa mã hóa","Thuật toán","Khóa"],correct:1},            "Xác thực người dùng"

    {id:43,part:"part2",question:"Ciphertext là gì?",options:["Văn bản gốc","Văn bản đã mã hóa","Khóa công khai","Phần mềm"],correct:1},        ],

    {id:44,part:"part2",question:"Symmetric Cryptography đặc điểm?",options:["Hai khóa khác nhau","Cùng khóa mã hóa và giải mã","Không cần khóa","Chỉ mã, không giải"],correct:1},        correct: 2

    {id:45,part:"part2",question:"Ưu điểm mật mã đối xứng?",options:["Dễ phân phối khóa","Tốc độ nhanh, hiệu quả dữ liệu lớn","Không cần quản lý","An toàn tuyệt đối"],correct:1},    },

    {id:46,part:"part2",question:"Nhược điểm mật mã đối xứng?",options:["Quá chậm","Khó phân phối quản lý khóa với nhiều người","Không mã hóa được","Tốn CPU"],correct:1},    {

    {id:47,part:"part2",question:"Thuật toán nào là đối xứng?",options:["RSA","AES","ECC","DSA"],correct:1},        id: 5,

    {id:48,part:"part2",question:"AES hỗ trợ độ dài khóa?",options:["Chỉ 128-bit","128, 192, 256 bit","512-bit","64-bit"],correct:1},        part: "part1",

    {id:49,part:"part2",question:"Tại sao DES không an toàn?",options:["Quá phức tạp","Khóa 56-bit quá ngắn, dễ brute force","Quá nhanh","Không tương thích"],correct:1},        question: "Tính Integrity (Toàn vẹn) đảm bảo rằng thông tin không bị gì?",

    {id:50,part:"part2",question:"3DES cải tiến DES thế nào?",options:["Thay đổi hoàn toàn","Áp dụng DES 3 lần với 2-3 khóa khác nhau","Tăng tốc","Giảm kích thước"],correct:1},        options: [

    {id:51,part:"part2",question:"Asymmetric Cryptography đặc điểm?",options:["Một khóa","Cặp khóa: public và private","Không cần khóa","Chỉ email"],correct:1},            "Không bị truy cập",

    {id:52,part:"part2",question:"Gửi tin mật cho Bob, Alice mã hóa bằng?",options:["Private key Alice","Public key Bob","Private key Bob","Bất kỳ"],correct:1},            "Không bị thay đổi, giả mạo trái phép",

    {id:53,part:"part2",question:"Bob giải mã tin từ Alice bằng?",options:["Public key Bob","Private key Bob","Public key Alice","Private key Alice"],correct:1},            "Không bị sao chép",

    {id:54,part:"part2",question:"Thuật toán nào bất đối xứng?",options:["AES","RSA","DES","Blowfish"],correct:1},            "Không bị mã hóa"

    {id:55,part:"part2",question:"RSA dựa bài toán toán học nào?",options:["Logarit rời rạc","Phân tích số nguyên lớn thành thừa số nguyên tố","Đường cong elliptic","Ba lô"],correct:1},        ],

    {id:56,part:"part2",question:"RSA: p=11, q=13 thì n=?",options:["24","143","120","132"],correct:1},        correct: 1

    {id:57,part:"part2",question:"RSA: p=11, q=13, φ(n)=(p-1)(q-1)=?",options:["143","120","110","132"],correct:1},    },

    {id:58,part:"part2",question:"ECC ưu điểm so RSA?",options:["Đơn giản hơn","Cùng độ bảo mật, khóa ngắn hơn nhiều","Nhanh gấp 100","Dễ triển khai"],correct:1},    {

    {id:59,part:"part2",question:"Diffie-Hellman dùng để?",options:["Mã hóa file","Trao đổi khóa bí mật qua kênh không bảo mật","Tạo chữ ký","Băm mật khẩu"],correct:1},        id: 6,

    {id:60,part:"part2",question:"SSL/TLS kết hợp mật mã thế nào?",options:["Chỉ đối xứng","RSA/ECC trao đổi khóa, AES mã hóa dữ liệu","Chỉ bất đối xứng","Không mã hóa"],correct:1},        part: "part1",

    {id:61,part:"part2",question:"Kerberos là gì?",options:["Thuật toán mã hóa","Giao thức xác thực mạng ticket-based (Windows Domain)","Hàm băm","Firewall"],correct:1},        question: "Ví dụ nào thể hiện tính Availability (Sẵn sàng)?",

    {id:62,part:"part2",question:"Kerberos: TGT do ai cấp?",options:["Client","Authentication Server (AS)","Application Server","Router"],correct:1},        options: [

    {id:63,part:"part2",question:"PKI là gì?",options:["Phần mềm","Hạ tầng khóa công khai quản lý chứng chỉ số","Giao thức","Hệ điều hành"],correct:1},            "Mã hóa email",

    {id:64,part:"part2",question:"CA có nhiệm vụ gì?",options:["Mã hóa dữ liệu","Cấp và quản lý chứng chỉ số","Lưu private key","Tạo password"],correct:1},            "Website ngân hàng hoạt động ổn định dù bị tấn công DDoS",

    {id:65,part:"part2",question:"Digital Certificate chứa gì?",options:["Chỉ tên","Public key, thông tin chủ sở hữu, chữ ký CA","Chỉ private key","Mật khẩu"],correct:1},            "Phân quyền truy cập file",

                "Kiểm tra checksum"

    // BÀI 4: HÀM BĂM & CHỮ KÝ SỐ (66-80)        ],

    {id:66,part:"part3",question:"Hash Function đặc điểm?",options:["Đảo ngược được","Đầu vào bất kỳ, đầu ra độ dài cố định","Chỉ dùng số","Mã hóa"],correct:1},        correct: 1

    {id:67,part:"part3",question:"'One-way' của hàm băm nghĩa là?",options:["Giải mã dễ","Không thể hoặc rất khó tính ngược từ hash về plaintext","Chỉ một chiều mạng","Băm một lần"],correct:1},    },

    {id:68,part:"part3",question:"Collision resistance là gì?",options:["Chống va chạm vật lý","Khó tìm hai input khác nhau cho cùng hash","Tốc độ","Kích thước"],correct:1},    {

    {id:69,part:"part3",question:"Avalanche effect nghĩa là?",options:["Băm chậm","Thay đổi nhỏ input gây thay đổi lớn output","Băm nhanh","Hash ngắn"],correct:1},        id: 7,

    {id:70,part:"part3",question:"Ứng dụng chính hàm băm?",options:["Mã hóa file","Kiểm tra toàn vẹn và lưu mật khẩu","Tạo khóa","Nén dữ liệu"],correct:1},        part: "part1",

    {id:71,part:"part3",question:"MD5 tạo hash độ dài?",options:["128 bit","256 bit","160 bit","512 bit"],correct:0},        question: "AAA trong an toàn thông tin là viết tắt của?",

    {id:72,part:"part3",question:"Tại sao MD5 không an toàn?",options:["Quá chậm","Đã tìm thấy collision, dễ tấn công","Quá phức tạp","Không tương thích"],correct:1},        options: [

    {id:73,part:"part3",question:"SHA-256 thuộc họ nào?",options:["MD5","SHA-2","SHA-1","SHA-3"],correct:1},            "Access, Authorization, Accounting",

    {id:74,part:"part3",question:"SHA-256 tạo hash độ dài?",options:["128 bit","256 bit","512 bit","160 bit"],correct:1},            "Authentication, Authorization, Accounting",

    {id:75,part:"part3",question:"Salt trong lưu mật khẩu tác dụng?",options:["Tăng tốc băm","Chuỗi ngẫu nhiên thêm vào chống rainbow table","Mã hóa password","Xóa password"],correct:1},            "Authentication, Access, Analysis",

    {id:76,part:"part3",question:"Rainbow table attack là gì?",options:["Tấn công mạng","Dùng bảng hash tính sẵn crack password","Tấn công vật lý","DDoS"],correct:1},            "Authorization, Analysis, Auditing"

    {id:77,part:"part3",question:"Digital Signature tạo thế nào?",options:["Mã hóa toàn message","Băm message, mã hóa hash bằng private key người ký","Chỉ băm","Mã hóa bằng public key"],correct:1},        ],

    {id:78,part:"part3",question:"Xác minh chữ ký, người nhận làm gì?",options:["Chỉ hash","Giải mã signature bằng public key, so sánh hash message","Mã hóa lại","Xóa"],correct:1},        correct: 1

    {id:79,part:"part3",question:"Chữ ký số đảm bảo?",options:["Chỉ mã hóa","Authentication, Integrity, Non-repudiation","Chỉ bảo mật","Chỉ tốc độ"],correct:1},    },

    {id:80,part:"part3",question:"ECDSA là gì?",options:["Thuật toán mã hóa","Chữ ký số dựa Elliptic Curve","Hàm băm","Giao thức"],correct:1},    {

            id: 8,

    // BÀI 5-6: QUẢN LÝ & XU HƯỚNG (81-100)        part: "part1",

    {id:81,part:"part3",question:"Quy trình quản lý rủi ro gồm?",options:["Chỉ nhận diện","Nhận diện, Phân tích, Đánh giá, Xử lý, Giám sát","Chỉ xử lý","Không cần"],correct:1},        question: "Authentication (Xác thực) trong AAA có nhiệm vụ gì?",

    {id:82,part:"part3",question:"Risk Mitigation là gì?",options:["Chấp nhận rủi ro","Biện pháp giảm likelihood hoặc impact","Chuyển rủi ro","Bỏ qua"],correct:1},        options: [

    {id:83,part:"part3",question:"Risk Transfer thường bằng?",options:["Xóa hệ thống","Mua bảo hiểm hoặc outsource","Tắt máy","Không làm gì"],correct:1},            "Phân quyền người dùng",

    {id:84,part:"part3",question:"ISO 27001 là tiêu chuẩn về?",options:["Chất lượng","Hệ thống quản lý an ninh thông tin (ISMS)","Môi trường","Y tế"],correct:1},            "Kiểm tra danh tính người dùng",

    {id:85,part:"part3",question:"NIST Cybersecurity Framework gồm?",options:["Chỉ Protect","Identify, Protect, Detect, Respond, Recover","Chỉ Detect","Plan, Do, Check, Act"],correct:1},            "Ghi log hành động",

    {id:86,part:"part3",question:"Pentest khác VA ở điểm nào?",options:["Giống nhau","Pentest khai thác thực tế, VA chỉ quét liệt kê","VA tốn kém hơn","Pentest tự động"],correct:1},            "Mã hóa dữ liệu"

    {id:87,part:"part3",question:"CVE là gì?",options:["Phần mềm test","Hệ thống định danh tiêu chuẩn lỗ hổng","Công ty","Giao thức"],correct:1},        ],

    {id:88,part:"part3",question:"CVSS đánh giá điều gì?",options:["Giá lỗ hổng","Mức độ nghiêm trọng lỗ hổng (0-10)","Số lượng","Thời gian"],correct:1},        correct: 1

    {id:89,part:"part3",question:"SIEM làm gì?",options:["Chỉ lưu log","Thu thập, phân tích log và cảnh báo đe dọa","Mã hóa","Quản lý firewall"],correct:1},    },

    {id:90,part:"part3",question:"Zero Trust dựa nguyên tắc?",options:["Tin tưởng mạng nội bộ","Never trust, always verify","Kiểm tra một lần","Tin thiết bị công ty"],correct:1},    {

    {id:91,part:"part3",question:"AI/ML ứng dụng trong an ninh?",options:["Thay con người","Phát hiện anomaly, phân tích hành vi, dự đoán tấn công","Làm đẹp UI","Không có"],correct:1},        id: 9,

    {id:92,part:"part3",question:"Blockchain ứng dụng như thế nào?",options:["Thay database","Đảm bảo toàn vẹn, minh bạch, chống giả mạo","Chỉ crypto","Không có"],correct:1},        part: "part1",

    {id:93,part:"part3",question:"Quantum Computing đe dọa mật mã?",options:["Không ảnh hưởng","Có thể phá RSA và ECC bằng thuật toán Shor","Làm mạnh hơn","Chỉ ảnh hưởng DES"],correct:1},        question: "Ví dụ nào về Something you know trong xác thực?",

    {id:94,part:"part3",question:"Post-Quantum Cryptography nghiên cứu?",options:["Mật mã cũ","Thuật toán chống máy tính lượng tử","Mật mã smartphone","Đơn giản"],correct:1},        options: [

    {id:95,part:"part3",question:"DevSecOps tích hợp bảo mật vào?",options:["Cuối dự án","Từ đầu trong toàn bộ vòng đời phát triển","Chỉ deploy","Sau lỗi"],correct:1},            "Vân tay",

    {id:96,part:"part3",question:"GDPR của EU quy định về?",options:["Thuế","Bảo vệ dữ liệu cá nhân và quyền riêng tư","Thương mại","Giáo dục"],correct:1},            "Mật khẩu, PIN",

    {id:97,part:"part3",question:"Luật ATTT VN 86/2015/QH13 quy định?",options:["Chỉ mạng xã hội","Bảo vệ an toàn hệ thống TT, quyền lợi hợp pháp","Chỉ email","Không liên quan"],correct:1},            "Thẻ thông minh",

    {id:98,part:"part3",question:"RTO là gì?",options:["Thời gian backup","Thời gian tối đa chấp nhận phục hồi hệ thống","Thời gian làm việc","Bảo trì"],correct:1},            "Nhận diện khuôn mặt"

    {id:99,part:"part3",question:"RPO là gì?",options:["Điểm cuối","Lượng dữ liệu tối đa chấp nhận mất (khoảng cách backup)","Vị trí backup","Phương pháp"],correct:1},        ],

    {id:100,part:"part3",question:"IDS khác IPS ở điểm nào?",options:["Giống nhau","IDS phát hiện cảnh báo, IPS chủ động chặn","IPS chậm hơn","IDS đắt hơn"],correct:1}        correct: 1

];    },

    {

// 3 đề thi, mỗi đề 50 câu        id: 10,

const examSets = [        part: "part1",

    {        question: "Lỗ hổng bảo mật (Vulnerability) là gì?",

        id: "exam1",        options: [

        title: "Đề 1 - Tổng quan & Mô hình",            "Công cụ tấn công",

        description: "50 câu: CIA, AAA, Vulnerability, Threat, Risk, Bell-LaPadula, Biba, RBAC, ABAC + Mật mã cơ bản",            "Điểm yếu trong hệ thống có thể bị khai thác",

        questions: questions.slice(0, 50)            "Phần mềm bảo mật",

    },            "Chính sách an ninh"

    {        ],

        id: "exam2",        correct: 1

        title: "Đề 2 - Mật mã & Hàm băm",    },

        description: "50 câu: Symmetric/Asymmetric, AES, RSA, ECC, Kerberos, PKI + Hash, Digital Signature",    {

        questions: questions.slice(25, 75)        id: 11,

    },        part: "part1",

    {        question: "Threat (Mối đe dọa) trong bảo mật là gì?",

        id: "exam3",        options: [

        title: "Đề 3 - Quản lý & Xu hướng",            "Điểm yếu hệ thống",

        description: "50 câu: PKI, Hash, Chữ ký số + ISO 27001, NIST, Zero Trust, AI/ML, Quantum, GDPR",            "Yếu tố có khả năng gây hại (hacker, malware, thiên tai)",

        questions: questions.slice(50, 100)            "Biện pháp bảo vệ",

    }            "Chính sách bảo mật"

];        ],

        correct: 1

if (typeof module !== "undefined" && module.exports) {    },

    module.exports = { questions, examSets };    {

}        id: 12,

        part: "part1",
        question: "Công thức tính Risk (Rủi ro) là gì?",
        options: [
            "Risk = Threat + Vulnerability",
            "Risk = Likelihood × Impact",
            "Risk = Impact / Threat",
            "Risk = Vulnerability - Impact"
        ],
        correct: 1
    },
    {
        id: 13,
        part: "part1",
        question: "Ví dụ nào về Insider Threat (Mối đe dọa nội bộ)?",
        options: [
            "Hacker tấn công từ bên ngoài",
            "Nhân viên cố tình bán dữ liệu khách hàng",
            "Virus từ email",
            "Tấn công DDoS"
        ],
        correct: 1
    },
    {
        id: 14,
        part: "part1",
        question: "Ví dụ nào về cấu hình sai (Misconfiguration)?",
        options: [
            "Sử dụng mật khẩu mạnh",
            "Database MongoDB để mặc định không mật khẩu, công khai trên Internet",
            "Bật tường lửa",
            "Cập nhật phần mềm"
        ],
        correct: 1
    },
    {
        id: 15,
        part: "part1",
        question: "Tại sao mật khẩu yếu là lỗ hổng nghiêm trọng?",
        options: [
            "Làm chậm hệ thống",
            "Dễ bị tấn công brute force và dictionary attack",
            "Khó nhớ",
            "Tốn dung lượng"
        ],
        correct: 1
    },
    {
        id: 16,
        part: "part1",
        question: "Xác thực đa yếu tố (MFA) kết hợp bao nhiêu yếu tố xác thực?",
        options: [
            "Chỉ 1 yếu tố",
            "Từ 2 yếu tố trở lên",
            "Chỉ 3 yếu tố",
            "Không giới hạn"
        ],
        correct: 1
    },
    {
        id: 17,
        part: "part1",
        question: "Nguyên tắc Least Privilege (Ít quyền nhất) nghĩa là gì?",
        options: [
            "Cho tất cả quyền admin",
            "Chỉ cấp quyền tối thiểu cần thiết để thực hiện công việc",
            "Không cấp quyền gì",
            "Cấp quyền ngẫu nhiên"
        ],
        correct: 1
    },
    {
        id: 18,
        part: "part1",
        question: "Ví dụ nào áp dụng nguyên tắc Least Privilege?",
        options: [
            "Tất cả nhân viên đều là admin",
            "Nhân viên kế toán chỉ truy cập phần mềm kế toán, không truy cập mã nguồn",
            "Mọi người dùng chung một tài khoản",
            "Không có phân quyền"
        ],
        correct: 1
    },
    {
        id: 19,
        part: "part1",
        question: "Yếu tố nào là mắt xích yếu nhất trong an toàn thông tin?",
        options: [
            "Phần cứng",
            "Con người",
            "Phần mềm",
            "Mạng"
        ],
        correct: 1
    },
    {
        id: 20,
        part: "part1",
        question: "Tại sao cần đào tạo Security Awareness cho nhân viên?",
        options: [
            "Để tốn thời gian",
            "Con người là mắt xích yếu, cần nâng cao nhận thức để tránh tấn công phishing và social engineering",
            "Vì luật bắt buộc",
            "Để tăng lương"
        ],
        correct: 1
    },

    // PHẦN 2: BÀI 2 - MÔ HÌNH VÀ CHÍNH SÁCH BẢO MẬT (Câu 21-35)
    {
        id: 21,
        part: "part1",
        question: "Mô hình Bell-LaPadula tập trung vào bảo vệ tính chất nào?",
        options: [
            "Availability",
            "Confidentiality (Bảo mật)",
            "Integrity",
            "Authentication"
        ],
        correct: 1
    },
    {
        id: 22,
        part: "part1",
        question: "Quy tắc 'No Read Up' trong Bell-LaPadula nghĩa là gì?",
        options: [
            "Ngăn người dùng cấp cao đọc dữ liệu cấp thấp",
            "Ngăn người dùng cấp thấp đọc dữ liệu cấp cao hơn",
            "Ngăn mọi người dùng đọc dữ liệu",
            "Bắt buộc mọi truy cập phải qua firewall"
        ],
        correct: 1
    },
    {
        id: 3,
        part: "part1",
        question: "AAA trong an toàn thông tin là viết tắt của gì?",
        options: [
            "Access, Authorization, Accounting",
            "Authentication, Authorization, Accounting",
            "Availability, Authentication, Authorization",
            "Analysis, Assessment, Auditing"
        ],
        correct: 1
    },
    {
        id: 4,
        part: "part1",
        question: "Ví dụ nào sau đây thuộc về An toàn thông tin (Information Safety)?",
        options: [
            "Mã hóa dữ liệu nhạy cảm",
            "Sao lưu dữ liệu định kỳ và hệ thống UPS",
            "Thiết lập firewall",
            "Phân quyền truy cập"
        ],
        correct: 1
    },
    {
        id: 5,
        part: "part1",
        question: "Lỗ hổng bảo mật (Security Vulnerability) là gì?",
        options: [
            "Phần mềm diệt virus",
            "Điểm yếu trong hệ thống có thể bị khai thác",
            "Công cụ tấn công",
            "Chính sách bảo mật"
        ],
        correct: 1
    },
    {
        id: 6,
        part: "part1",
        question: "Mô hình bảo mật thông tin khác với Chính sách bảo mật thông tin như thế nào?",
        options: [
            "Mô hình là nền tảng lý thuyết, Chính sách là ứng dụng thực tế cụ thể",
            "Hoàn toàn giống nhau",
            "Chính sách quan trọng hơn",
            "Mô hình chỉ áp dụng cho doanh nghiệp lớn"
        ],
        correct: 0
    },
    {
        id: 7,
        part: "part1",
        question: "Mật mã học (Cryptography) là gì?",
        options: [
            "Nghiên cứu về mật khẩu",
            "Ngành khoa học nghiên cứu biến đổi thông tin từ plaintext thành ciphertext",
            "Công cụ bảo mật mạng",
            "Phần mềm mã hóa"
        ],
        correct: 1
    },
    {
        id: 8,
        part: "part1",
        question: "Trong mật mã học, Plaintext là gì?",
        options: [
            "Văn bản đã mã hóa",
            "Văn bản gốc chưa mã hóa",
            "Khóa mã hóa",
            "Thuật toán mã hóa"
        ],
        correct: 1
    },
    {
        id: 9,
        part: "part1",
        question: "Công thức tổng quát của thuật toán mã hóa là gì?",
        options: [
            "C = EKe(M) - Bản mã = Mã hóa bằng khóa Ke của bản rõ M",
            "M = DKd(C)",
            "K = E(M,C)",
            "C = M + K"
        ],
        correct: 0
    },
    {
        id: 10,
        part: "part1",
        question: "Hai loại hệ mật mã chính là gì?",
        options: [
            "Mật mã đơn giản và phức tạp",
            "Mật mã đối xứng và bất đối xứng",
            "Mật mã công khai và riêng tư",
            "Mật mã cổ điển và hiện đại"
        ],
        correct: 1
    },
    {
        id: 11,
        part: "part1",
        question: "Trong mật mã đối xứng (Symmetric Encryption), khóa mã hóa và khóa giải mã có đặc điểm gì?",
        options: [
            "Hoàn toàn khác nhau",
            "Giống nhau hoặc dễ dàng suy ra từ nhau",
            "Không liên quan",
            "Một khóa công khai, một khóa bí mật"
        ],
        correct: 1
    },
    {
        id: 12,
        part: "part1",
        question: "Ưu điểm chính của mật mã đối xứng là gì?",
        options: [
            "Dễ quản lý khóa",
            "Tốc độ mã hóa nhanh, phù hợp với dữ liệu lớn",
            "Không cần trao đổi khóa",
            "An toàn tuyệt đối"
        ],
        correct: 1
    },
    {
        id: 13,
        part: "part1",
        question: "Nhược điểm lớn nhất của mật mã đối xứng là gì?",
        options: [
            "Tốc độ chậm",
            "Khó quản lý và phân phối khóa khi số người dùng lớn",
            "Không đủ an toàn",
            "Cần nhiều bộ nhớ"
        ],
        correct: 1
    },
    {
        id: 14,
        part: "part1",
        question: "Thuật toán DES (Data Encryption Standard) có độ dài khóa là bao nhiêu?",
        options: [
            "128 bit",
            "56 bit",
            "256 bit",
            "512 bit"
        ],
        correct: 1
    },
    {
        id: 15,
        part: "part1",
        question: "Tại sao DES không còn được khuyến nghị sử dụng?",
        options: [
            "Quá chậm",
            "Độ dài khóa 56-bit quá ngắn, dễ bị tấn công brute force",
            "Quá phức tạp",
            "Không tương thích"
        ],
        correct: 1
    },
    {
        id: 16,
        part: "part1",
        question: "AES (Advanced Encryption Standard) hỗ trợ độ dài khóa nào?",
        options: [
            "Chỉ 128 bit",
            "128, 192, 256 bit",
            "256, 512 bit",
            "64, 128 bit"
        ],
        correct: 1
    },
    {
        id: 17,
        part: "part1",
        question: "Trong mật mã bất đối xứng (Asymmetric Encryption), mỗi người dùng có mấy khóa?",
        options: [
            "Một khóa duy nhất",
            "Hai khóa: khóa công khai và khóa bí mật",
            "Ba khóa",
            "Không cần khóa"
        ],
        correct: 1
    },
    {
        id: 18,
        part: "part1",
        question: "Để gửi tin mật cho Bob, Alice cần mã hóa bằng khóa nào?",
        options: [
            "Khóa bí mật của Alice",
            "Khóa công khai của Bob",
            "Khóa bí mật của Bob",
            "Khóa công khai của Alice"
        ],
        correct: 1
    },
    {
        id: 19,
        part: "part1",
        question: "Thuật toán RSA dựa trên bài toán khó nào?",
        options: [
            "Logarit rời rạc",
            "Phân tích số nguyên lớn thành thừa số nguyên tố",
            "Bài toán ba lô",
            "Bài toán đường đi ngắn nhất"
        ],
        correct: 1
    },
    {
        id: 20,
        part: "part1",
        question: "Nhược điểm của mật mã bất đối xứng so với đối xứng là gì?",
        options: [
            "Kém an toàn hơn",
            "Tốc độ chậm hơn nhiều (100-1000 lần)",
            "Khóa dễ bị đánh cắp",
            "Không thể mã hóa dữ liệu lớn"
        ],
        correct: 1
    },
    {
        id: 21,
        part: "part1",
        question: "Trong thực tế, SSL/TLS kết hợp hai loại mật mã như thế nào?",
        options: [
            "Chỉ dùng mật mã đối xứng",
            "Mật mã bất đối xứng để trao đổi khóa, mật mã đối xứng để mã hóa dữ liệu",
            "Chỉ dùng mật mã bất đối xứng",
            "Không dùng mã hóa"
        ],
        correct: 1
    },
    {
        id: 22,
        part: "part1",
        question: "Diffie-Hellman được sử dụng để làm gì?",
        options: [
            "Mã hóa dữ liệu",
            "Trao đổi khóa bí mật an toàn qua kênh không bảo mật",
            "Tạo chữ ký số",
            "Xác thực người dùng"
        ],
        correct: 1
    },
    {
        id: 23,
        part: "part1",
        question: "Elliptic Curve Cryptography (ECC) có ưu điểm gì so với RSA?",
        options: [
            "Đơn giản hơn",
            "Cùng mức độ an toàn với khóa ngắn hơn nhiều",
            "Nhanh hơn rất nhiều",
            "Dễ cài đặt hơn"
        ],
        correct: 1
    },
    {
        id: 24,
        part: "part1",
        question: "Giao thức Kerberos được sử dụng trong môi trường nào?",
        options: [
            "Mạng gia đình",
            "Mạng doanh nghiệp (Windows Domain, Single Sign-On)",
            "Mạng công cộng",
            "Internet"
        ],
        correct: 1
    },
    {
        id: 25,
        part: "part1",
        question: "Trong Kerberos, KDC là viết tắt của gì?",
        options: [
            "Key Distribution Center",
            "Kernel Data Control",
            "Key Development Center",
            "Knowledge Distribution Core"
        ],
        correct: 0
    },
    {
        id: 26,
        part: "part1",
        question: "Xác thực một chiều (One-way Authentication) có nghĩa là gì?",
        options: [
            "Hai bên cùng xác thực",
            "Chỉ một bên xác thực danh tính bên kia",
            "Không cần xác thực",
            "Xác thực ba bên"
        ],
        correct: 1
    },
    {
        id: 27,
        part: "part1",
        question: "Xác thực hai chiều (Mutual Authentication) được áp dụng trong trường hợp nào?",
        options: [
            "Đăng nhập email",
            "SSL/TLS handshake - cả client và server xác thực lẫn nhau",
            "Đọc báo online",
            "Xem video YouTube"
        ],
        correct: 1
    },
    {
        id: 28,
        part: "part1",
        question: "PKI (Public Key Infrastructure) là gì?",
        options: [
            "Công ty bảo mật",
            "Hạ tầng khóa công khai - hệ thống quản lý chứng chỉ số",
            "Giao thức mạng",
            "Phần mềm mã hóa"
        ],
        correct: 1
    },
    {
        id: 29,
        part: "part1",
        question: "Certificate Authority (CA) trong PKI có vai trò gì?",
        options: [
            "Mã hóa dữ liệu",
            "Cấp phát và quản lý chứng chỉ số",
            "Lưu trữ khóa bí mật",
            "Tạo mật khẩu"
        ],
        correct: 1
    },
    {
        id: 30,
        part: "part1",
        question: "Registration Authority (RA) trong PKI làm gì?",
        options: [
            "Thay thế CA",
            "Xác minh danh tính trước khi CA cấp chứng chỉ",
            "Mã hóa dữ liệu",
            "Lưu trữ certificate"
        ],
        correct: 1
    },
    {
        id: 31,
        part: "part1",
        question: "CRL (Certificate Revocation List) dùng để làm gì?",
        options: [
            "Tạo chứng chỉ mới",
            "Danh sách các chứng chỉ đã bị thu hồi",
            "Gia hạn chứng chỉ",
            "Xác thực người dùng"
        ],
        correct: 1
    },
    {
        id: 32,
        part: "part1",
        question: "OCSP (Online Certificate Status Protocol) cải tiến gì so với CRL?",
        options: [
            "An toàn hơn",
            "Kiểm tra trạng thái chứng chỉ realtime thay vì tải toàn bộ danh sách",
            "Nhanh hơn trong mọi trường hợp",
            "Không có sự khác biệt"
        ],
        correct: 1
    },
    {
        id: 33,
        part: "part1",
        question: "Các thành phần cơ bản của PKI bao gồm?",
        options: [
            "Chỉ có CA",
            "CA, RA, Certificate Repository, CRL",
            "Chỉ có chứng chỉ số",
            "Firewall và IDS"
        ],
        correct: 1
    },
    {
        id: 34,
        part: "part1",
        question: "Side-channel attack trong mật mã học là gì?",
        options: [
            "Tấn công mạng",
            "Khai thác thông tin từ quá trình thực thi (thời gian, điện năng, âm thanh)",
            "Tấn công database",
            "Tấn công DDoS"
        ],
        correct: 1
    },

    // PHẦN 2: BÀI 4-5 - HÀM BĂM, CHỮ KÝ SỐ VÀ KIỂM SOÁT TRUY CẬP (CÂU 35-67)
    {
        id: 35,
        part: "part2",
        question: "Hàm băm (Hash Function) có đặc điểm gì?",
        options: [
            "Có thể đảo ngược",
            "Nhận đầu vào bất kỳ, tạo ra đầu ra độ dài cố định",
            "Chỉ dùng cho mật khẩu",
            "Mã hóa dữ liệu"
        ],
        correct: 1
    },
    {
        id: 36,
        part: "part2",
        question: "Đặc tính 'Deterministic' của hàm băm có nghĩa là gì?",
        options: [
            "Ngẫu nhiên",
            "Cùng đầu vào luôn cho ra cùng kết quả băm",
            "Không thể dự đoán",
            "Thay đổi liên tục"
        ],
        correct: 1
    },
    {
        id: 37,
        part: "part2",
        question: "Đặc tính 'One-way' của hàm băm nghĩa là gì?",
        options: [
            "Có thể giải mã ngược lại",
            "Khó hoặc không thể tính toán ngược từ hash về dữ liệu gốc",
            "Chỉ hoạt động một chiều mạng",
            "Chỉ băm một lần"
        ],
        correct: 1
    },
    {
        id: 38,
        part: "part2",
        question: "Collision resistance trong hàm băm là gì?",
        options: [
            "Không bị va chạm vật lý",
            "Khó tìm hai đầu vào khác nhau cho cùng giá trị băm",
            "Tốc độ xử lý nhanh",
            "Chống tấn công mạng"
        ],
        correct: 1
    },
    {
        id: 39,
        part: "part2",
        question: "Avalanche effect trong hàm băm có nghĩa là gì?",
        options: [
            "Băm chậm dần",
            "Thay đổi nhỏ ở đầu vào gây thay đổi lớn ở đầu ra",
            "Băm theo chuỗi",
            "Không ổn định"
        ],
        correct: 1
    },
    {
        id: 40,
        part: "part2",
        question: "Ứng dụng chính của hàm băm trong ATTT là gì?",
        options: [
            "Mã hóa dữ liệu",
            "Kiểm tra toàn vẹn dữ liệu và lưu trữ mật khẩu",
            "Tạo khóa mã hóa",
            "Xóa dữ liệu an toàn"
        ],
        correct: 1
    },
    {
        id: 41,
        part: "part2",
        question: "MD5 tạo ra giá trị băm có độ dài bao nhiêu?",
        options: [
            "128 bit",
            "256 bit",
            "160 bit",
            "512 bit"
        ],
        correct: 0
    },
    {
        id: 42,
        part: "part2",
        question: "Tại sao MD5 không còn được khuyến nghị sử dụng?",
        options: [
            "Quá chậm",
            "Đã tìm thấy collision, không còn an toàn",
            "Quá phức tạp",
            "Không tương thích"
        ],
        correct: 1
    },
    {
        id: 43,
        part: "part2",
        question: "SHA-1 tạo ra giá trị băm có độ dài bao nhiêu?",
        options: [
            "128 bit",
            "160 bit",
            "256 bit",
            "512 bit"
        ],
        correct: 1
    },
    {
        id: 44,
        part: "part2",
        question: "SHA-256 thuộc họ thuật toán nào?",
        options: [
            "MD5",
            "SHA-2",
            "SHA-1",
            "SHA-3"
        ],
        correct: 1
    },
    {
        id: 45,
        part: "part2",
        question: "Chữ ký số (Digital Signature) được tạo bằng cách nào?",
        options: [
            "Mã hóa toàn bộ message bằng khóa bí mật",
            "Băm message, rồi mã hóa hash bằng khóa bí mật của người ký",
            "Chỉ băm message",
            "Mã hóa bằng khóa công khai"
        ],
        correct: 1
    },
    {
        id: 46,
        part: "part2",
        question: "Để xác minh chữ ký số, người nhận cần làm gì?",
        options: [
            "Chỉ cần hash",
            "Giải mã chữ ký bằng khóa công khai, so sánh với hash của message",
            "Mã hóa lại",
            "Không cần làm gì"
        ],
        correct: 1
    },
    {
        id: 47,
        part: "part2",
        question: "Chữ ký số đảm bảo các đặc tính nào?",
        options: [
            "Chỉ mã hóa",
            "Toàn vẹn, xác thực nguồn gốc và chống chối bỏ",
            "Chỉ bảo mật",
            "Chỉ tốc độ"
        ],
        correct: 1
    },
    {
        id: 48,
        part: "part2",
        question: "RSA Signature là chuẩn chữ ký số dựa trên thuật toán nào?",
        options: [
            "DES",
            "RSA",
            "AES",
            "SHA"
        ],
        correct: 1
    },
    {
        id: 49,
        part: "part2",
        question: "DSA (Digital Signature Algorithm) dựa trên bài toán khó nào?",
        options: [
            "Phân tích số nguyên",
            "Logarit rời rạc",
            "Bài toán ba lô",
            "NP-Complete"
        ],
        correct: 1
    },
    {
        id: 50,
        part: "part2",
        question: "ECDSA là gì?",
        options: [
            "Thuật toán mã hóa",
            "Chữ ký số dựa trên đường cong Elliptic",
            "Hàm băm",
            "Giao thức mạng"
        ],
        correct: 1
    },
    {
        id: 51,
        part: "part2",
        question: "Salt trong lưu trữ mật khẩu có tác dụng gì?",
        options: [
            "Tăng tốc độ băm",
            "Chuỗi ngẫu nhiên thêm vào mật khẩu trước khi băm để chống rainbow table",
            "Mã hóa mật khẩu",
            "Xóa mật khẩu"
        ],
        correct: 1
    },
    {
        id: 52,
        part: "part2",
        question: "Rainbow table attack là gì?",
        options: [
            "Tấn công mạng",
            "Sử dụng bảng hash đã tính sẵn để crack mật khẩu",
            "Tấn công vật lý",
            "Tấn công DDoS"
        ],
        correct: 1
    },
    {
        id: 53,
        part: "part2",
        question: "Birthday attack thường được sử dụng để tấn công vào?",
        options: [
            "Mã hóa đối xứng",
            "Hàm băm - tìm collision",
            "Firewall",
            "Database"
        ],
        correct: 1
    },
    {
        id: 54,
        part: "part2",
        question: "Kiểm soát truy cập (Access Control) có mục tiêu chính là gì?",
        options: [
            "Tăng tốc độ hệ thống",
            "Đảm bảo chỉ người được phép mới truy cập tài nguyên",
            "Giảm chi phí",
            "Tăng dung lượng"
        ],
        correct: 1
    },
    {
        id: 55,
        part: "part2",
        question: "Ba yếu tố xác thực (Authentication factors) là gì?",
        options: [
            "Tên, mật khẩu, email",
            "Something you know, have, are",
            "Username, password, token",
            "ID, password, fingerprint"
        ],
        correct: 1
    },
    {
        id: 56,
        part: "part2",
        question: "'Something you know' trong xác thực là gì?",
        options: [
            "Vân tay",
            "Mật khẩu, PIN",
            "Thẻ thông minh",
            "Khuôn mặt"
        ],
        correct: 1
    },
    {
        id: 57,
        part: "part2",
        question: "'Something you have' trong xác thực là gì?",
        options: [
            "Mật khẩu",
            "Thẻ thông minh, token, điện thoại",
            "Vân tay",
            "Giọng nói"
        ],
        correct: 1
    },
    {
        id: 58,
        part: "part2",
        question: "'Something you are' trong xác thực là gì?",
        options: [
            "Mật khẩu",
            "Sinh trắc học: vân tay, khuôn mặt, mống mắt",
            "Thẻ",
            "Token"
        ],
        correct: 1
    },
    {
        id: 59,
        part: "part2",
        question: "Multi-Factor Authentication (MFA) là gì?",
        options: [
            "Nhập mật khẩu nhiều lần",
            "Xác thực sử dụng từ 2 yếu tố trở lên",
            "Có nhiều mật khẩu",
            "Xác thực cho nhiều người"
        ],
        correct: 1
    },
    {
        id: 60,
        part: "part2",
        question: "Mô hình DAC (Discretionary Access Control) có đặc điểm gì?",
        options: [
            "Quản trị viên kiểm soát tất cả",
            "Chủ sở hữu tài nguyên quyết định ai được truy cập",
            "Dựa trên nhãn bảo mật",
            "Dựa trên vai trò"
        ],
        correct: 1
    },
    {
        id: 61,
        part: "part2",
        question: "Mô hình MAC (Mandatory Access Control) có đặc điểm gì?",
        options: [
            "Người dùng tự quyết định",
            "Hệ thống kiểm soát dựa trên nhãn bảo mật, người dùng không thể thay đổi",
            "Dựa trên vai trò",
            "Không có kiểm soát"
        ],
        correct: 1
    },
    {
        id: 62,
        part: "part2",
        question: "Mô hình RBAC (Role-Based Access Control) dựa trên nguyên tắc nào?",
        options: [
            "Danh tính cá nhân",
            "Vai trò của người dùng trong tổ chức",
            "Nhãn bảo mật",
            "Địa chỉ IP"
        ],
        correct: 1
    },
    {
        id: 63,
        part: "part2",
        question: "Ví dụ về RBAC trong thực tế là gì?",
        options: [
            "Mỗi người có mật khẩu riêng",
            "Nhân viên kế toán có quyền truy cập phần mềm kế toán, nhân viên sale không có",
            "Tất cả đều admin",
            "Không có phân quyền"
        ],
        correct: 1
    },
    {
        id: 64,
        part: "part2",
        question: "ABAC (Attribute-Based Access Control) ra quyết định dựa trên gì?",
        options: [
            "Chỉ vai trò",
            "Nhiều thuộc tính: người dùng, tài nguyên, môi trường",
            "Chỉ mật khẩu",
            "Chỉ thời gian"
        ],
        correct: 1
    },
    {
        id: 65,
        part: "part2",
        question: "Single Sign-On (SSO) có lợi ích gì?",
        options: [
            "Nhiều mật khẩu hơn",
            "Đăng nhập một lần, truy cập nhiều ứng dụng",
            "Bảo mật kém hơn",
            "Chậm hơn"
        ],
        correct: 1
    },
    {
        id: 66,
        part: "part2",
        question: "OAuth 2.0 được sử dụng để làm gì?",
        options: [
            "Mã hóa dữ liệu",
            "Ủy quyền truy cập (authorization) cho ứng dụng bên thứ ba",
            "Xác thực người dùng",
            "Tạo mật khẩu"
        ],
        correct: 1
    },
    {
        id: 67,
        part: "part2",
        question: "OpenID Connect (OIDC) là gì?",
        options: [
            "Giao thức mã hóa",
            "Lớp xác thực (authentication) trên OAuth 2.0",
            "Hàm băm",
            "Firewall"
        ],
        correct: 1
    },

    // PHẦN 3: BÀI 6-8 - RỦI RO, XU HƯỚNG VÀ PHÁP LÝ (CÂU 68-100)
    {
        id: 68,
        part: "part3",
        question: "Công thức tính rủi ro bảo mật là gì?",
        options: [
            "Rủi ro = Mối đe dọa + Lỗ hổng",
            "Rủi ro = Mối đe dọa × Lỗ hổng × Tác động",
            "Rủi ro = Tác động / Lỗ hổng",
            "Rủi ro = Mối đe dọa - Tác động"
        ],
        correct: 1
    },
    {
        id: 69,
        part: "part3",
        question: "Mối đe dọa (Threat) trong bảo mật thông tin là gì?",
        options: [
            "Lỗi phần mềm",
            "Tác nhân hoặc sự kiện có khả năng gây hại (hacker, malware, thiên tai)",
            "Chính sách bảo mật",
            "Firewall"
        ],
        correct: 1
    },
    {
        id: 70,
        part: "part3",
        question: "Lỗ hổng (Vulnerability) là gì?",
        options: [
            "Công cụ tấn công",
            "Điểm yếu trong hệ thống có thể bị khai thác",
            "Mối đe dọa",
            "Giải pháp bảo mật"
        ],
        correct: 1
    },
    {
        id: 71,
        part: "part3",
        question: "Tác động (Impact) trong rủi ro bảo mật đề cập đến gì?",
        options: [
            "Tốc độ tấn công",
            "Hậu quả khi sự cố xảy ra (mất dữ liệu, gián đoạn dịch vụ, thiệt hại tài chính)",
            "Số lượng hacker",
            "Chi phí bảo mật"
        ],
        correct: 1
    },
    {
        id: 72,
        part: "part3",
        question: "Các loại rủi ro bảo mật thường gặp bao gồm?",
        options: [
            "Chỉ có rủi ro kỹ thuật",
            "Kỹ thuật, con người, quy trình, vật lý, pháp lý",
            "Chỉ rủi ro từ hacker",
            "Chỉ rủi ro từ virus"
        ],
        correct: 1
    },
    {
        id: 73,
        part: "part3",
        question: "Quy trình đánh giá rủi ro bao gồm các bước nào?",
        options: [
            "Chỉ nhận diện rủi ro",
            "Nhận diện, phân tích, đánh giá, xử lý, giám sát rủi ro",
            "Chỉ xử lý rủi ro",
            "Không cần quy trình"
        ],
        correct: 1
    },
    {
        id: 74,
        part: "part3",
        question: "Bước 'Nhận diện rủi ro' (Risk Identification) làm gì?",
        options: [
            "Xử lý rủi ro",
            "Xác định các mối đe dọa và lỗ hổng có thể ảnh hưởng đến hệ thống",
            "Giám sát rủi ro",
            "Chấp nhận rủi ro"
        ],
        correct: 1
    },
    {
        id: 75,
        part: "part3",
        question: "Phân tích rủi ro (Risk Analysis) ước lượng điều gì?",
        options: [
            "Chi phí hệ thống",
            "Xác suất xảy ra và mức độ tác động của rủi ro",
            "Số lượng nhân viên",
            "Dung lượng server"
        ],
        correct: 1
    },
    {
        id: 76,
        part: "part3",
        question: "Phân tích rủi ro định tính (Qualitative) sử dụng thang đo nào?",
        options: [
            "Chỉ số tiền",
            "Thang mô tả như Thấp, Trung bình, Cao",
            "Chỉ phần trăm",
            "Không có thang đo"
        ],
        correct: 1
    },
    {
        id: 77,
        part: "part3",
        question: "Phân tích rủi ro định lượng (Quantitative) sử dụng gì?",
        options: [
            "Mô tả văn bản",
            "Số liệu cụ thể (xác suất, thiệt hại tài chính)",
            "Màu sắc",
            "Cảm xúc"
        ],
        correct: 1
    },
    {
        id: 78,
        part: "part3",
        question: "Các phương án xử lý rủi ro (Risk Treatment) bao gồm?",
        options: [
            "Chỉ chấp nhận",
            "Chấp nhận, giảm thiểu, chuyển giao, tránh né",
            "Chỉ giảm thiểu",
            "Chỉ bỏ qua"
        ],
        correct: 1
    },
    {
        id: 79,
        part: "part3",
        question: "Giảm thiểu rủi ro (Risk Mitigation) nghĩa là gì?",
        options: [
            "Chấp nhận rủi ro",
            "Áp dụng biện pháp kỹ thuật/tổ chức để giảm xác suất hoặc tác động",
            "Chuyển rủi ro",
            "Bỏ qua rủi ro"
        ],
        correct: 1
    },
    {
        id: 80,
        part: "part3",
        question: "Chuyển giao rủi ro (Risk Transfer) thường được thực hiện bằng cách nào?",
        options: [
            "Xóa hệ thống",
            "Mua bảo hiểm hoặc thuê ngoài dịch vụ",
            "Tắt máy tính",
            "Không làm gì"
        ],
        correct: 1
    },
    {
        id: 81,
        part: "part3",
        question: "Tránh né rủi ro (Risk Avoidance) có nghĩa là gì?",
        options: [
            "Chấp nhận rủi ro",
            "Không thực hiện hoạt động gây ra rủi ro",
            "Giảm thiểu rủi ro",
            "Chuyển giao rủi ro"
        ],
        correct: 1
    },
    {
        id: 82,
        part: "part3",
        question: "ISO 27001 là tiêu chuẩn về gì?",
        options: [
            "Chất lượng sản phẩm",
            "Hệ thống quản lý an ninh thông tin (ISMS)",
            "Môi trường",
            "Sức khỏe"
        ],
        correct: 1
    },
    {
        id: 83,
        part: "part3",
        question: "NIST Cybersecurity Framework bao gồm các chức năng cốt lõi nào?",
        options: [
            "Chỉ có Protect",
            "Identify, Protect, Detect, Respond, Recover",
            "Chỉ có Detect",
            "Plan, Do, Check, Act"
        ],
        correct: 1
    },
    {
        id: 84,
        part: "part3",
        question: "COBIT (Control Objectives for Information and Related Technologies) tập trung vào gì?",
        options: [
            "Lập trình",
            "Quản trị và quản lý IT",
            "Thiết kế phần cứng",
            "Marketing"
        ],
        correct: 1
    },
    {
        id: 85,
        part: "part3",
        question: "Penetration Testing (Pentest) là gì?",
        options: [
            "Test hiệu năng",
            "Mô phỏng tấn công thực tế để tìm lỗ hổng",
            "Test giao diện",
            "Test tải"
        ],
        correct: 1
    },
    {
        id: 86,
        part: "part3",
        question: "Vulnerability Scanning khác Penetration Testing ở điểm nào?",
        options: [
            "Hoàn toàn giống nhau",
            "Scanning tự động quét lỗ hổng, Pentest khai thác thực tế và đánh giá tác động",
            "Pentest rẻ hơn",
            "Scanning nguy hiểm hơn"
        ],
        correct: 1
    },
    {
        id: 87,
        part: "part3",
        question: "Zero Trust Security Model dựa trên nguyên tắc nào?",
        options: [
            "Tin tưởng mọi người trong mạng nội bộ",
            "Never trust, always verify - không tin tưởng mặc định, luôn xác minh",
            "Chỉ kiểm tra một lần",
            "Tin tưởng thiết bị công ty"
        ],
        correct: 1
    },
    {
        id: 88,
        part: "part3",
        question: "AI và Machine Learning trong ATTT được ứng dụng để làm gì?",
        options: [
            "Thay thế con người hoàn toàn",
            "Phát hiện anomaly, phân tích hành vi, dự đoán tấn công",
            "Chỉ làm đẹp giao diện",
            "Không có ứng dụng"
        ],
        correct: 1
    },
    {
        id: 89,
        part: "part3",
        question: "SIEM (Security Information and Event Management) làm gì?",
        options: [
            "Chỉ lưu log",
            "Thu thập, phân tích log và cảnh báo realtime về mối đe dọa",
            "Xóa log",
            "Tạo log giả"
        ],
        correct: 1
    },
    {
        id: 90,
        part: "part3",
        question: "SOAR (Security Orchestration, Automation and Response) có tác dụng gì?",
        options: [
            "Thay thế SIEM",
            "Tự động hóa quy trình ứng phó sự cố",
            "Chỉ giám sát",
            "Không liên quan đến bảo mật"
        ],
        correct: 1
    },
    {
        id: 91,
        part: "part3",
        question: "Blockchain được ứng dụng trong ATTT như thế nào?",
        options: [
            "Thay thế database truyền thống",
            "Đảm bảo tính toàn vẹn dữ liệu, minh bạch, chống giả mạo",
            "Chỉ dùng cho cryptocurrency",
            "Không có ứng dụng trong ATTT"
        ],
        correct: 1
    },
    {
        id: 92,
        part: "part3",
        question: "Quantum Computing đe dọa đến mật mã hiện tại như thế nào?",
        options: [
            "Không ảnh hưởng gì",
            "Có thể phá vỡ RSA và ECC bằng thuật toán Shor",
            "Làm mật mã mạnh hơn",
            "Chỉ ảnh hưởng đến DES"
        ],
        correct: 1
    },
    {
        id: 93,
        part: "part3",
        question: "Post-Quantum Cryptography nghiên cứu gì?",
        options: [
            "Mật mã cũ",
            "Thuật toán mật mã chống lại máy tính lượng tử",
            "Mật mã cho smartphone",
            "Mật mã đơn giản"
        ],
        correct: 1
    },
    {
        id: 94,
        part: "part3",
        question: "DevSecOps tích hợp bảo mật vào giai đoạn nào?",
        options: [
            "Chỉ cuối dự án",
            "Ngay từ đầu trong toàn bộ vòng đời phát triển",
            "Chỉ khi deploy",
            "Sau khi có lỗi"
        ],
        correct: 1
    },
    {
        id: 95,
        part: "part3",
        question: "Container Security quan tâm đến vấn đề gì?",
        options: [
            "Chỉ hiệu năng",
            "Bảo mật container images, runtime, orchestration",
            "Chỉ dung lượng",
            "Chỉ màu sắc UI"
        ],
        correct: 1
    },
    {
        id: 96,
        part: "part3",
        question: "Cloud Security khác với On-premise Security ở điểm nào?",
        options: [
            "Hoàn toàn giống nhau",
            "Trách nhiệm chia sẻ giữa cloud provider và khách hàng",
            "Cloud không cần bảo mật",
            "On-premise an toàn tuyệt đối"
        ],
        correct: 1
    },
    {
        id: 97,
        part: "part3",
        question: "Luật An toàn thông tin mạng Việt Nam số 86/2015/QH13 quy định về gì?",
        options: [
            "Chỉ về mạng xã hội",
            "Bảo vệ an toàn hệ thống thông tin, quyền và lợi ích hợp pháp của cá nhân/tổ chức",
            "Chỉ về email",
            "Không liên quan ATTT"
        ],
        correct: 1
    },
    {
        id: 98,
        part: "part3",
        question: "GDPR (General Data Protection Regulation) của EU quy định về gì?",
        options: [
            "Thuế",
            "Bảo vệ dữ liệu cá nhân và quyền riêng tư",
            "Thương mại",
            "Giáo dục"
        ],
        correct: 1
    },
    {
        id: 99,
        part: "part3",
        question: "Nghị định 85/2016/NĐ-CP của Việt Nam quy định về gì?",
        options: [
            "Giao thông",
            "Bảo đảm an toàn hệ thống thông tin theo cấp độ",
            "Y tế",
            "Xây dựng"
        ],
        correct: 1
    },
    {
        id: 100,
        part: "part3",
        question: "Security Awareness Training quan trọng vì sao?",
        options: [
            "Không quan trọng",
            "Con người là mắt xích yếu nhất, cần đào tạo nhận thức về bảo mật",
            "Chỉ cho IT",
            "Lãng phí thời gian"
        ],
        correct: 1
    }
];

// Tạo 3 đề thi, mỗi đề 50 câu dựa 100% trên nội dung bài giảng
const examSets = [
    {
        id: "exam1",
        title: "Đề thi 1 - Tổng quan và Mô hình bảo mật",
        description: "50 câu: Bài 1-2 (CIA, AAA, Vulnerability, Threat, Risk, Bell-LaPadula, Biba, RBAC, DAC, MAC, ABAC, Chính sách bảo mật) + Bài 3 (Mật mã đối xứng/bất đối xứng, AES, RSA)",
        questions: questions.slice(0, 50)
    },
    {
        id: "exam2",
        title: "Đề thi 2 - Mật mã ứng dụng và Hàm băm", 
        description: "50 câu: Bài 2-3 (Mô hình bảo mật, Symmetric/Asymmetric Crypto, RSA, ECC, Diffie-Hellman, Kerberos, PKI) + Bài 4 (Hash Functions, MD5, SHA-256, Salt, Digital Signature, ECDSA)",
        questions: questions.slice(25, 75)
    },
    {
        id: "exam3",
        title: "Đề thi 3 - Chữ ký số và Quản lý rủi ro",
        description: "50 câu: Bài 3-4 (PKI, CA, Hash Functions, Digital Signature) + Bài 5-6 (Risk Management, ISO 27001, NIST, CVE, CVSS, SIEM, Zero Trust, AI/ML Security, Quantum Computing, Post-Quantum Crypto, DevSecOps, GDPR, RTO, RPO, IDS/IPS)",
        questions: questions.slice(50, 100)
    }
];

// Tạo 3 đề thi, mỗi đề 50 câu dựa 100% trên nội dung bài giảng
const examSets = [
    {
        id: "exam1",
        title: "Đề thi 1 - Tổng quan và Mô hình bảo mật",
        description: "50 câu: Bài 1-2 (CIA, AAA, Vulnerability, Threat, Risk, Bell-LaPadula, Biba, RBAC, DAC, MAC, ABAC, Chính sách bảo mật) + Bài 3 (Mật mã đối xứng/bất đối xứng, AES, RSA)",
        questions: questions.slice(0, 50)
    },
    {
        id: "exam2",
        title: "Đề thi 2 - Mật mã ứng dụng và Hàm băm", 
        description: "50 câu: Bài 2-3 (Mô hình bảo mật, Symmetric/Asymmetric Crypto, RSA, ECC, Diffie-Hellman, Kerberos, PKI) + Bài 4 (Hash Functions, MD5, SHA-256, Salt, Digital Signature, ECDSA)",
        questions: questions.slice(25, 75)
    },
    {
        id: "exam3",
        title: "Đề thi 3 - Chữ ký số và Quản lý rủi ro",
        description: "50 câu: Bài 3-4 (PKI, CA, Hash Functions, Digital Signature) + Bài 5-6 (Risk Management, ISO 27001, NIST, CVE, CVSS, SIEM, Zero Trust, AI/ML Security, Quantum Computing, Post-Quantum Crypto, DevSecOps, GDPR, RTO, RPO, IDS/IPS)",
        questions: questions.slice(50, 100)
    }
];

// Export để sử dụng trong ứng dụng quiz
if (typeof module !== "undefined" && module.exports) {
    module.exports = { questions, examSets };
}
        options: [
            "An toàn thông tin xử lý luật và cơ chế phối hợp quốc gia, an ninh thông tin chỉ là sao lưu dữ liệu",
            "An toàn thông tin tập trung vào biện pháp kỹ thuật như MFA và mã hóa, an ninh thông tin là khung pháp lý và phối hợp cơ quan quản lý",
            "An ninh thông tin chỉ dành cho cấp cá nhân còn an toàn thông tin dành cho quốc gia",
            "Hai khái niệm hoàn toàn giống nhau trong mọi tình huống"
        ],
        correct: 1
    },
    {
        id: 102,
        part: "part4",
        question: "Quy tắc 'No Read Up' trong mô hình Bell-LaPadula nhằm mục tiêu gì?",
        options: [
            "Ngăn người dùng cấp cao đọc dữ liệu cấp thấp",
            "Ngăn người dùng cấp thấp đọc dữ liệu cấp cao hơn",
            "Ngăn mọi người dùng đọc dữ liệu",
            "Bắt buộc mọi truy cập phải qua firewall"
        ],
        correct: 1
    },
    {
        id: 103,
        part: "part4",
        question: "Quy tắc 'No Write Down' của Bell-LaPadula ngăn chặn điều gì?",
        options: [
            "Người dùng cấp thấp ghi vào tài liệu cùng cấp",
            "Người dùng cấp cao ghi thông tin xuống cấp thấp hơn",
            "Người dùng cấp cao đọc tài liệu cấp cao",
            "Người dùng cấp thấp đọc tài liệu cấp thấp"
        ],
        correct: 1
    },
    {
        id: 104,
        part: "part4",
        question: "Trong mô hình Biba, quy tắc 'No Write Up' giúp bảo vệ điều gì?",
        options: [
            "Ngăn dữ liệu độ tin cậy thấp ghi lên mức độ tin cậy cao",
            "Ngăn người dùng cấp cao ghi xuống cấp thấp",
            "Buộc mọi bản ghi phải được mã hóa",
            "Ngăn truy cập mạng Internet"
        ],
        correct: 0
    },
    {
        id: 105,
        part: "part4",
        question: "Mô hình Clark-Wilson đảm bảo tính toàn vẹn bằng cách nào?",
        options: [
            "Kiểm soát truy cập dựa trên địa chỉ IP",
            "Sử dụng firewall hai lớp",
            "Áp dụng giao dịch hợp lệ và phân tách nhiệm vụ",
            "Mã hóa toàn bộ cơ sở dữ liệu"
        ],
        correct: 2
    },
    {
        id: 106,
        part: "part4",
        question: "Mô hình Brewer-Nash (Chinese Wall) phù hợp nhất với tình huống nào sau đây?",
        options: [
            "Tổ chức cần chống tấn công DDoS",
            "Công ty tư vấn tài chính phải tránh truy cập dữ liệu của các khách hàng cạnh tranh",
            "Doanh nghiệp muốn tăng băng thông mạng",
            "Trường học cần phân bổ tài nguyên máy in"
        ],
        correct: 1
    },
    {
        id: 107,
        part: "part4",
        question: "Bước đầu tiên trong quy trình 6 bước xây dựng chính sách bảo mật của bài giảng là gì?",
        options: [
            "Triển khai và truyền thông chính sách",
            "Khảo sát và đánh giá hiện trạng",
            "Giám sát và kiểm tra",
            "Cập nhật, cải tiến"
        ],
        correct: 1
    },
    {
        id: 108,
        part: "part4",
        question: "Bước nào trong quy trình xây dựng chính sách yêu cầu ban hành văn bản và đào tạo nhân viên?",
        options: [
            "Khảo sát, đánh giá",
            "Xây dựng chính sách",
            "Triển khai và truyền thông",
            "Giám sát, kiểm tra"
        ],
        correct: 2
    },
    {
        id: 109,
        part: "part4",
        question: "Mục tiêu chính của phần 'Quy trình ứng phó sự cố' trong chính sách bảo mật là gì?",
        options: [
            "Đặt mật khẩu mạnh",
            "Hướng dẫn phát hiện, phản ứng, phục hồi và báo cáo sự cố",
            "Tăng tốc độ mạng",
            "Chia sẻ tài nguyên phần cứng"
        ],
        correct: 1
    },
    {
        id: 110,
        part: "part4",
        question: "Giao thức xác thực challenge–response giúp tránh vấn đề nào?",
        options: [
            "Sử dụng tường lửa",
            "Truyền mật khẩu dạng văn bản thuần qua mạng",
            "Giới hạn số lần đăng nhập",
            "Mã hóa cơ sở dữ liệu"
        ],
        correct: 1
    },
    {
        id: 111,
        part: "part4",
        question: "Trong bắt tay TLS, sau khi trình duyệt xác thực chứng chỉ máy chủ hợp lệ, bước tiếp theo là gì?",
        options: [
            "Máy khách chấm dứt kết nối",
            "Máy khách tạo pre-master secret và gửi nó được mã hóa bằng khóa công khai của máy chủ",
            "Máy khách yêu cầu CA cấp lại chứng chỉ",
            "Máy khách gửi mật khẩu người dùng ở dạng văn bản thuần"
        ],
        correct: 1
    },
    {
        id: 112,
        part: "part4",
        question: "Authentication Server (AS) trong Kerberos có nhiệm vụ gì?",
        options: [
            "Cấp trực tiếp ticket dịch vụ",
            "Phát hành Ticket Granting Ticket (TGT) cho người dùng sau khi xác thực",
            "Lưu trữ log truy cập",
            "Tạo khóa công khai cho người dùng"
        ],
        correct: 1
    },
    {
        id: 113,
        part: "part4",
        question: "Ticket Granting Server (TGS) trong Kerberos thực hiện chức năng nào?",
        options: [
            "Xác thực người dùng lần đầu",
            "Cấp ticket dịch vụ dựa trên TGT đã có",
            "Phát hành chứng chỉ số",
            "Quản lý mật khẩu người dùng"
        ],
        correct: 1
    },
    {
        id: 114,
        part: "part4",
        question: "Lợi ích chính mà Kerberos mang lại cho tổ chức theo bài giảng là gì?",
        options: [
            "Loại bỏ nhu cầu mã hóa",
            "Cung cấp cơ chế Single Sign-On sau khi đăng nhập ban đầu",
            "Thay thế hoàn toàn firewall",
            "Tự động cập nhật phần mềm"
        ],
        correct: 1
    },
    {
        id: 115,
        part: "part4",
        question: "Khi kết hợp điều khiển truy cập với mã hóa file như ví dụ trong bài, ưu điểm chính là gì?",
        options: [
            "Người dùng không cần đăng nhập",
            "Dữ liệu vẫn được bảo vệ ngay cả khi bị sao chép ra ngoài hệ thống",
            "Không cần phân quyền nữa",
            "Tăng tốc độ truyền dữ liệu"
        ],
        correct: 1
    },
    {
        id: 116,
        part: "part4",
        question: "Vì sao mô hình hybrid encryption vẫn cần sử dụng mã hóa đối xứng cho phần dữ liệu chính?",
        options: [
            "Mã hóa đối xứng dễ quản lý khóa hơn",
            "Mã hóa đối xứng nhanh và hiệu quả cho dữ liệu lớn sau khi khóa phiên được trao đổi bằng mã hóa bất đối xứng",
            "Để loại bỏ nhu cầu chứng chỉ số",
            "Vì mã hóa bất đối xứng không hỗ trợ dữ liệu nhị phân"
        ],
        correct: 1
    },
    {
        id: 117,
        part: "part4",
        question: "Trong thuật toán RSA, số mũ mã hóa e phải thỏa điều kiện nào?",
        options: [
            "e phải bằng p × q",
            "1 < e < φ(n) và gcd(e, φ(n)) = 1",
            "e phải là số chẵn",
            "e phải chia hết cho p"
        ],
        correct: 1
    },
    {
        id: 118,
        part: "part4",
        question: "Với p = 11 và q = 13 trong ví dụ RSA của bài giảng, giá trị φ(n) là bao nhiêu?",
        options: [
            "110",
            "120",
            "132",
            "143"
        ],
        correct: 1
    },
    {
        id: 119,
        part: "part4",
        question: "Trong ví dụ RSA (p = 11, q = 13, e = 7), bản rõ M = 9 sẽ cho bản mã C bằng bao nhiêu?",
        options: [
            "9",
            "37",
            "103",
            "121"
        ],
        correct: 1
    },
    {
        id: 120,
        part: "part4",
        question: "Khi kiểm tra chữ ký số, nếu giá trị băm tính lại khác với giá trị băm giải mã từ chữ ký thì điều gì kết luận được?",
        options: [
            "Chữ ký vẫn hợp lệ vì chữ ký luôn ưu tiên",
            "Khóa công khai bị sai",
            "Thông điệp đã bị thay đổi hoặc chữ ký không hợp lệ nên phải từ chối",
            "Có thể bỏ qua vì sai số nhỏ"
        ],
        correct: 2
    },
    {
        id: 121,
        part: "part4",
        question: "Thuật toán nào sau đây thuộc họ SHA-3 được nêu trong bài?",
        options: [
            "Keccak",
            "Whirlpool",
            "MD4",
            "Tiger"
        ],
        correct: 0
    },
    {
        id: 122,
        part: "part4",
        question: "Ứng dụng nào minh họa việc dùng hàm băm để giảm trùng lặp dữ liệu theo bài giảng?",
        options: [
            "Sử dụng hash để phát hiện file trùng và chỉ lưu một bản",
            "Mã hóa toàn bộ file",
            "Tạo mật khẩu mới",
            "Nén file"
        ],
        correct: 0
    },
    {
        id: 123,
        part: "part4",
        question: "Vì sao salt phải ngẫu nhiên và duy nhất cho từng mật khẩu khi lưu trữ?",
        options: [
            "Để dễ nhớ hơn",
            "Để attacker không thể tái sử dụng bảng băm dựng sẵn cho nhiều người dùng",
            "Để hash ngắn hơn",
            "Để không cần lưu hash"
        ],
        correct: 1
    },
    {
        id: 124,
        part: "part4",
        question: "Nếu hai người dùng có cùng mật khẩu nhưng mỗi người có salt khác nhau, điều gì sẽ xảy ra?",
        options: [
            "Hai giá trị hash giống nhau nên dễ bị suy đoán",
            "Hai giá trị hash khác nhau, khó suy luận mật khẩu chung",
            "Salt làm mật khẩu biến mất",
            "Salt bắt buộc hai người phải đổi mật khẩu"
        ],
        correct: 1
    },
    {
        id: 125,
        part: "part4",
        question: "Tính chống chối bỏ của chữ ký số dựa vào yếu tố nào?",
        options: [
            "Khóa công khai của người nhận",
            "Khóa bí mật của người ký",
            "Thuật toán băm SHA-1",
            "Chứng chỉ của bên thứ ba"
        ],
        correct: 1
    },
    {
        id: 126,
        part: "part4",
        question: "Trong S/MIME, chứng chỉ số được dùng để làm gì?",
        options: [
            "Mã hóa mật khẩu người dùng",
            "Phân phối khóa công khai và xác thực danh tính người gửi",
            "Kiểm tra chính tả email",
            "Ngăn email spam"
        ],
        correct: 1
    },
    {
        id: 127,
        part: "part4",
        question: "Vì sao Elliptic Curve Cryptography (ECC) được khuyến nghị trong các thiết bị IoT theo bài giảng?",
        options: [
            "ECC không cần khóa",
            "ECC cho mức an toàn cao với khóa ngắn, phù hợp thiết bị hạn chế tài nguyên",
            "ECC chỉ dùng để nén dữ liệu",
            "ECC không cần xử lý số học"
        ],
        correct: 1
    },
    {
        id: 128,
        part: "part4",
        question: "Trong các ví dụ về TLS, HMAC được sử dụng để đảm bảo điều gì?",
        options: [
            "Bí mật của bản tin",
            "Toàn vẹn và xác thực bản tin",
            "Phân phối khóa",
            "Giảm kích thước thông điệp"
        ],
        correct: 1
    },
    {
        id: 129,
        part: "part4",
        question: "Giao thức nào được nhắc tới như giải pháp mã hóa email end-to-end dựa trên khóa công khai?",
        options: [
            "FTP",
            "PGP",
            "Telnet",
            "SNMP"
        ],
        correct: 1
    },
    {
        id: 130,
        part: "part4",
        question: "Theo tình huống IoT trong bài, kết hợp bảo mật nào phù hợp để dữ liệu cảm biến y tế không bị giả mạo?",
        options: [
            "RSA với khóa 4096 bit và Telnet",
            "ECC kết hợp TLS/DTLS để ký và mã hóa kênh truyền",
            "Chỉ cần mật khẩu mặc định cho cảm biến",
            "Tắt hoàn toàn việc truyền dữ liệu"
        ],
        correct: 1
    },
    {
        id: 131,
        part: "part4",
        question: "Trong tình huống lưu trữ đám mây, biện pháp nào bảo vệ dữ liệu ở trạng thái lưu trữ và khi truyền theo gợi ý bài giảng?",
        options: [
            "Mã hóa AES cho dữ liệu lưu trữ và TLS cho dữ liệu truyền",
            "Chỉ sử dụng mật khẩu dài",
            "Chỉ bật tường lửa",
            "Đặt server ở phòng khóa"
        ],
        correct: 0
    },
    {
        id: 132,
        part: "part4",
        question: "Tại sao dịch vụ truyền hình trả phí nên dùng mã hóa đối xứng cho luồng nội dung theo bài giảng?",
        options: [
            "Mã hóa đối xứng an toàn tuyệt đối",
            "Mã hóa đối xứng cho phép xử lý tốc độ cao với luồng video",
            "Mã hóa đối xứng không cần phân phối khóa",
            "Mã hóa đối xứng miễn phí bản quyền"
        ],
        correct: 1
    },
    {
        id: 133,
        part: "part4",
        question: "Nếu khóa giải mã Pay-TV bị lộ như tình huống thảo luận, biện pháp nào được khuyến nghị?",
        options: [
            "Bỏ qua vì không ảnh hưởng",
            "Xoay vòng khóa và sử dụng thẻ thông minh/quản lý khóa động",
            "Chuyển toàn bộ hệ thống sang HTTP",
            "Công khai khóa cho tất cả người dùng"
        ],
        correct: 1
    },
    {
        id: 134,
        part: "part4",
        question: "Ngoài chữ ký số, biện pháp nào nên kết hợp để bảo vệ bản quyền phần mềm theo tình huống bài giảng?",
        options: [
            "Không cần bổ sung vì chữ ký số đủ",
            "Quản lý giấy phép, kiểm tra máy chủ và cơ chế chống phân tích ngược",
            "Chỉ đổi giao diện",
            "Xóa tính năng cập nhật"
        ],
        correct: 1
    },
    {
        id: 135,
        part: "part4",
        question: "Trong tình huống BYOD, hành vi nào của nhân viên tạo ra rủi ro lớn nhất?",
        options: [
            "Sử dụng Wi-Fi của công ty",
            "Lưu mật khẩu hệ thống công ty trên trình duyệt của máy cá nhân không được bảo vệ",
            "Đổi mật khẩu mỗi tháng",
            "Khóa màn hình khi rời bàn"
        ],
        correct: 1
    },
    {
        id: 136,
        part: "part4",
        question: "Biện pháp ở cấp cá nhân nào được khuyến nghị trong tình huống BYOD?",
        options: [
            "Không cần khóa màn hình",
            "Không lưu mật khẩu trên trình duyệt và khóa/ bảo vệ thiết bị cá nhân trước khi truy cập hệ thống",
            "Chia sẻ tài khoản cho bạn cùng phòng",
            "Sử dụng chung USB"
        ],
        correct: 1
    },
    {
        id: 137,
        part: "part4",
        question: "Theo bài giảng, biện pháp ở cấp tổ chức nào giúp giảm rủi ro BYOD?",
        options: [
            "Cho phép mọi thiết bị truy cập mà không kiểm tra",
            "Áp dụng chính sách BYOD chặt chẽ, yêu cầu bảo mật thiết bị, bật MFA và đào tạo định kỳ",
            "Chỉ dựa vào antivirus",
            "Không cho nhân viên làm việc từ xa"
        ],
        correct: 1
    },
    {
        id: 138,
        part: "part4",
        question: "Trong chuỗi Threat – Vulnerability – Impact của bài giảng, 'Exploit' được hiểu là gì?",
        options: [
            "Một bản vá phần mềm",
            "Hành động hoặc công cụ khai thác lỗ hổng để mối đe dọa trở thành hiện thực",
            "Mật khẩu mạnh",
            "Một chính sách bảo mật"
        ],
        correct: 1
    },
    {
        id: 139,
        part: "part4",
        question: "Trong ví dụ website thương mại điện tử, lỗ hổng (vulnerability) là gì?",
        options: [
            "Hacker gửi email phishing",
            "Ứng dụng web chưa vá lỗi SQL Injection",
            "Người dùng đặt mật khẩu mạnh",
            "Công ty mua bảo hiểm an ninh mạng"
        ],
        correct: 1
    },
    {
        id: 140,
        part: "part4",
        question: "Trong ví dụ mối đe dọa nội bộ, tác nhân đe dọa (threat) là ai?",
        options: [
            "Firewall",
            "Nhân viên nội bộ bất mãn có quyền truy cập",
            "Khách hàng",
            "Máy in"
        ],
        correct: 1
    },
    {
        id: 141,
        part: "part4",
        question: "Theo phần thảo luận CIA, tính chất nào quan trọng nhất đối với bệnh viện?",
        options: [
            "Confidentiality",
            "Integrity",
            "Availability",
            "Accountability"
        ],
        correct: 1
    },
    {
        id: 142,
        part: "part4",
        question: "Đối với ngân hàng, bài giảng nhấn mạnh tính chất CIA nào quan trọng nhất?",
        options: [
            "Integrity",
            "Availability",
            "Confidentiality",
            "Accountability"
        ],
        correct: 2
    },
    {
        id: 143,
        part: "part4",
        question: "Theo ví dụ trường đại học, thuộc tính nào của CIA được ưu tiên?",
        options: [
            "Availability",
            "Confidentiality",
            "Integrity",
            "Non-repudiation"
        ],
        correct: 0
    },
    {
        id: 144,
        part: "part4",
        question: "Khi nhận email lạ với tiêu đề 'Bảng lương tháng này' gửi cho nhiều nhân viên, quản trị viên nên làm gì đầu tiên theo gợi ý bài giảng?",
        options: [
            "Mở file đính kèm để kiểm tra",
            "Thông báo toàn công ty, chặn email, kiểm tra log để ngăn phishing",
            "Xóa email và bỏ qua",
            "Chia sẻ email lên mạng xã hội"
        ],
        correct: 1
    },
    {
        id: 145,
        part: "part4",
        question: "Nếu thông tin cá nhân (CMND, số tài khoản) bị rò rỉ theo tình huống bài giảng, hành động ưu tiên là gì?",
        options: [
            "Chờ xem có ai liên hệ",
            "Liên hệ ngân hàng để khóa tài khoản và đổi mật khẩu các dịch vụ liên quan",
            "Đăng lên mạng xã hội",
            "Bỏ qua vì không nghiêm trọng"
        ],
        correct: 1
    },
    {
        id: 146,
        part: "part4",
        question: "Trong quản lý rủi ro, biện pháp nào giúp giảm 'khả năng xảy ra' (Likelihood)?",
        options: [
            "Tăng cường sao lưu sau sự cố",
            "Vá kịp thời lỗ hổng phần mềm",
            "Mua bảo hiểm",
            "Ghi log sau khi tấn công xảy ra"
        ],
        correct: 1
    },
    {
        id: 147,
        part: "part4",
        question: "Ví dụ nào dưới đây thể hiện lỗ hổng cấu hình sai (misconfiguration) theo bài giảng?",
        options: [
            "Giới hạn đăng nhập sai",
            "Để nguyên tài khoản quản trị với mật khẩu mặc định của nhà sản xuất",
            "Sử dụng VPN",
            "Bật xác thực đa yếu tố"
        ],
        correct: 1
    },
    {
        id: 148,
        part: "part4",
        question: "Ví dụ nào minh họa cơ chế xác thực yếu trong bài giảng?",
        options: [
            "Áp dụng mật khẩu tối thiểu 12 ký tự",
            "Không giới hạn số lần đăng nhập sai và không bật MFA",
            "Dùng OTP",
            "Sử dụng smartcard"
        ],
        correct: 1
    },
    {
        id: 149,
        part: "part4",
        question: "Hành vi nào thể hiện lạm dụng quyền truy cập như đã nêu trong bài?",
        options: [
            "Cấp quyền phù hợp vai trò",
            "Chia sẻ tài khoản quản trị cho nhiều người dùng",
            "Bật ghi log truy cập",
            "Đổi mật khẩu định kỳ"
        ],
        correct: 1
    },
    {
        id: 150,
        part: "part4",
        question: "Ví dụ nào cho thấy biện pháp an toàn thông tin trong ngân hàng điện tử theo bài giảng?",
        options: [
            "Lưu trữ dữ liệu ở dạng văn bản thuần",
            "Mã hóa end-to-end giữa ứng dụng khách và máy chủ giao dịch",
            "Tắt hệ thống vào cuối ngày",
            "Chia sẻ mật khẩu cho khách hàng"
        ],
        correct: 1
    }
];

const examSets = [
    {
        id: "exam1",
        title: "Đề 1",
        questions: questions.slice(0, 50)
    },
    {
        id: "exam2",
        title: "Đề 2",
        questions: questions.slice(50, 100)
    },
    {
        id: "exam3",
        title: "Đề 3",
        questions: questions.slice(100, 150)
    }
];

if (typeof module !== "undefined") {
    module.exports = { questions, examSets };
}
