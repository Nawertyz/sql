/* Bổ sung kiến thức SQL Server. Sandbox SQLite: xem giới hạn từng bài. */
const extraLessons = [
  {
    "name": "Nền tảng Database, Table, Row, Column, Schema",
    "ts": [
      [
        "Database và Table",
        "Database là nơi lưu trữ có tổ chức; table là tập bản ghi cùng cấu trúc. Trong SSMS dùng CREATE DATABASE, USE và GO để chuyển ngữ cảnh; GO là dấu phân lô của công cụ, không phải lệnh T-SQL.",
        "SELECT * FROM [schema].[bảng]",
        "SELECT * FROM dbo.PhongBan",
        "",
        "Không nhầm database với bảng. Mô phỏng chỉ có một database; CREATE DATABASE/USE/GO thực hiện trong SSMS.",
        "PhongBan"
      ],
      [
        "Row và Column",
        "Row là một bản ghi; column là một thuộc tính, mỗi cột có tên và kiểu dữ liệu. Một dòng nhân viên có một MaNV.",
        "SELECT cột1, cột2 FROM bảng",
        "SELECT MaNV,HoTen FROM NhanVien",
        "",
        "Không dùng SELECT * khi đề yêu cầu đúng các cột.",
        "NhanVien"
      ],
      [
        "Schema dbo",
        "Schema là không gian tên chứa đối tượng trong database; dbo là schema thường gặp. Tên đầy đủ giúp tránh nhầm bảng cùng tên ở schema khác.",
        "SELECT cột FROM dbo.bảng",
        "SELECT TenDA FROM dbo.DuAn",
        "",
        "Không dùng dbo như tên database. Sandbox ánh xạ dbo về bảng mẫu.",
        "DuAn"
      ]
    ],
    "qs": [
      {
        "t": "Xem toàn bộ bảng dự án.",
        "a": "SELECT * FROM DuAn",
        "m": "",
        "o": false,
        "h": [
          "Database là nơi lưu trữ có tổ chức; table là tập bản ghi cùng cấu trúc. Trong SSMS dùng CREATE DATABASE, USE và GO để chuyển ngữ cảnh; GO là dấu phân lô của công cụ, không phải lệnh T-SQL.",
          "Cú pháp: SELECT * FROM [schema].[bảng]"
        ]
      },
      {
        "t": "Xem toàn bộ bảng phân công.",
        "a": "SELECT * FROM PhanCong",
        "m": "",
        "o": false,
        "h": [
          "Database là nơi lưu trữ có tổ chức; table là tập bản ghi cùng cấu trúc. Trong SSMS dùng CREATE DATABASE, USE và GO để chuyển ngữ cảnh; GO là dấu phân lô của công cụ, không phải lệnh T-SQL.",
          "Cú pháp: SELECT * FROM [schema].[bảng]"
        ]
      },
      {
        "t": "Lấy MaPB,TenPB.",
        "a": "SELECT MaPB,TenPB FROM PhongBan",
        "m": "",
        "o": false,
        "h": [
          "Row là một bản ghi; column là một thuộc tính, mỗi cột có tên và kiểu dữ liệu. Một dòng nhân viên có một MaNV.",
          "Cú pháp: SELECT cột1, cột2 FROM bảng"
        ]
      },
      {
        "t": "Lấy MaDA,NganSach.",
        "a": "SELECT MaDA,NganSach FROM DuAn",
        "m": "",
        "o": false,
        "h": [
          "Row là một bản ghi; column là một thuộc tính, mỗi cột có tên và kiểu dữ liệu. Một dòng nhân viên có một MaNV.",
          "Cú pháp: SELECT cột1, cột2 FROM bảng"
        ]
      },
      {
        "t": "Lấy tên phòng từ dbo.PhongBan.",
        "a": "SELECT TenPB FROM dbo.PhongBan",
        "m": "",
        "o": false,
        "h": [
          "Schema là không gian tên chứa đối tượng trong database; dbo là schema thường gặp. Tên đầy đủ giúp tránh nhầm bảng cùng tên ở schema khác.",
          "Cú pháp: SELECT cột FROM dbo.bảng"
        ]
      },
      {
        "t": "Lấy mã nhân viên từ dbo.NhanVien.",
        "a": "SELECT MaNV FROM dbo.NhanVien",
        "m": "",
        "o": false,
        "h": [
          "Schema là không gian tên chứa đối tượng trong database; dbo là schema thường gặp. Tên đầy đủ giúp tránh nhầm bảng cùng tên ở schema khác.",
          "Cú pháp: SELECT cột FROM dbo.bảng"
        ]
      }
    ]
  },
  {
    "name": "Kiểu dữ liệu và chọn kiểu",
    "ts": [
      [
        "INT, BIGINT, BIT",
        "INT chứa số nguyên từ -2147483648 đến 2147483647; BIGINT có miền lớn hơn; BIT lưu 0, 1 hoặc NULL. Không dùng số nguyên cho mã cần giữ số 0 đầu.",
        "CAST(biểu_thức AS INT)",
        "SELECT MaNV,CAST(Luong AS INT) AS LuongNguyen FROM NhanVien",
        "",
        "INT có thể tràn; kiểu SQLite không kiểm tra miền INT như SQL Server.",
        "NhanVien"
      ],
      [
        "CHAR, VARCHAR, NCHAR, NVARCHAR",
        "CHAR có độ dài cố định; VARCHAR thay đổi. NCHAR/NVARCHAR lưu Unicode; dùng N trước literal Unicode trong T-SQL. n là độ dài khai báo, không mặc định là không giới hạn.",
        "CAST(biểu_thức AS NVARCHAR(n))",
        "SELECT MaNV,HoTen FROM NhanVien WHERE ThanhPho=N'Hà Nội'",
        "",
        "Không dùng VARCHAR thông thường cho tiếng Việt nếu chưa kiểm tra collation/encoding; sandbox không kiểm tra độ dài.",
        "NhanVien"
      ],
      [
        "DECIMAL, FLOAT, DATE, DATETIME2",
        "DECIMAL(p,s) là số chính xác với p chữ số tổng và s chữ số thập phân; FLOAT gần đúng. DATE chỉ có ngày; DATETIME2 có thời gian và độ chính xác khai báo. Tiền thường dùng DECIMAL.",
        "CAST(biểu_thức AS DECIMAL(p,s))",
        "SELECT MaNV,Luong,NgayVao FROM NhanVien",
        "",
        "Không lưu ngày bằng chuỗi tùy ý, không dùng FLOAT để đối soát tiền chính xác; sandbox không áp dụng precision SQL Server.",
        "NhanVien"
      ]
    ],
    "qs": [
      {
        "t": "Lấy MaDA và ngân sách chia 1000000.",
        "a": "SELECT MaDA,NganSach/1000000 FROM DuAn",
        "m": "",
        "o": false,
        "h": [
          "INT chứa số nguyên từ -2147483648 đến 2147483647; BIGINT có miền lớn hơn; BIT lưu 0, 1 hoặc NULL. Không dùng số nguyên cho mã cần giữ số 0 đầu.",
          "Cú pháp: CAST(biểu_thức AS INT)"
        ]
      },
      {
        "t": "Lấy MaNV và cờ có thưởng dương bằng CASE 1/0.",
        "a": "SELECT MaNV,CASE WHEN Thuong>0 THEN 1 ELSE 0 END FROM NhanVien",
        "m": "",
        "o": false,
        "h": [
          "INT chứa số nguyên từ -2147483648 đến 2147483647; BIGINT có miền lớn hơn; BIT lưu 0, 1 hoặc NULL. Không dùng số nguyên cho mã cần giữ số 0 đầu.",
          "Cú pháp: CAST(biểu_thức AS INT)"
        ]
      },
      {
        "t": "Lấy HoTen người ở Huế.",
        "a": "SELECT HoTen FROM NhanVien WHERE ThanhPho=N'Huế'",
        "m": "",
        "o": false,
        "h": [
          "CHAR có độ dài cố định; VARCHAR thay đổi. NCHAR/NVARCHAR lưu Unicode; dùng N trước literal Unicode trong T-SQL. n là độ dài khai báo, không mặc định là không giới hạn.",
          "Cú pháp: CAST(biểu_thức AS NVARCHAR(n))"
        ]
      },
      {
        "t": "Lấy tên phòng Kế toán.",
        "a": "SELECT TenPB FROM PhongBan WHERE TenPB=N'Kế toán'",
        "m": "",
        "o": false,
        "h": [
          "CHAR có độ dài cố định; VARCHAR thay đổi. NCHAR/NVARCHAR lưu Unicode; dùng N trước literal Unicode trong T-SQL. n là độ dài khai báo, không mặc định là không giới hạn.",
          "Cú pháp: CAST(biểu_thức AS NVARCHAR(n))"
        ]
      },
      {
        "t": "Lấy MaNV, thu nhập gồm thưởng NULL tính 0.",
        "a": "SELECT MaNV,Luong+ISNULL(Thuong,0) FROM NhanVien",
        "m": "",
        "o": false,
        "h": [
          "DECIMAL(p,s) là số chính xác với p chữ số tổng và s chữ số thập phân; FLOAT gần đúng. DATE chỉ có ngày; DATETIME2 có thời gian và độ chính xác khai báo. Tiền thường dùng DECIMAL.",
          "Cú pháp: CAST(biểu_thức AS DECIMAL(p,s))"
        ]
      },
      {
        "t": "Lấy MaNV,NgayVao từ 2024-01-01 trở đi.",
        "a": "SELECT MaNV,NgayVao FROM NhanVien WHERE NgayVao>='2024-01-01'",
        "m": "",
        "o": false,
        "h": [
          "DECIMAL(p,s) là số chính xác với p chữ số tổng và s chữ số thập phân; FLOAT gần đúng. DATE chỉ có ngày; DATETIME2 có thời gian và độ chính xác khai báo. Tiền thường dùng DECIMAL.",
          "Cú pháp: CAST(biểu_thức AS DECIMAL(p,s))"
        ]
      }
    ]
  },
  {
    "name": "SELECT, FROM và AS riêng biệt",
    "ts": [
      [
        "SELECT",
        "SELECT quyết định mỗi dòng kết quả có cột nào; có thể tính biểu thức. Dấu * chọn tất cả cột.",
        "SELECT cột1, biểu_thức FROM bảng",
        "SELECT MaNV,Luong*12 FROM NhanVien",
        "",
        "Thiếu dấu phẩy hoặc dùng tên cột không tồn tại.",
        "NhanVien"
      ],
      [
        "FROM",
        "FROM xác định nguồn dữ liệu trước khi lọc và chọn cột. Khi nối, FROM chứa tập bảng và quan hệ nối.",
        "SELECT cột FROM bảng",
        "SELECT MaDA,TenDA FROM DuAn",
        "",
        "Chọn sai bảng nguồn hoặc quên FROM.",
        "DuAn"
      ],
      [
        "AS",
        "AS đặt bí danh cột hoặc bảng, không đổi cấu trúc thật. Bí danh cột dùng được trong ORDER BY nhưng thường không dùng trong WHERE cùng cấp.",
        "SELECT cột AS bí_danh FROM bảng AS b",
        "SELECT n.HoTen AS Ten FROM NhanVien AS n",
        "",
        "Không dùng bí danh cột SELECT trực tiếp trong WHERE cùng cấp.",
        "NhanVien"
      ]
    ],
    "qs": [
      {
        "t": "Lấy HoTen và Luong.",
        "a": "SELECT HoTen,Luong FROM NhanVien",
        "m": "",
        "o": false,
        "h": [
          "SELECT quyết định mỗi dòng kết quả có cột nào; có thể tính biểu thức. Dấu * chọn tất cả cột.",
          "Cú pháp: SELECT cột1, biểu_thức FROM bảng"
        ]
      },
      {
        "t": "Lấy MaDA và ngân sách gấp đôi.",
        "a": "SELECT MaDA,NganSach*2 FROM DuAn",
        "m": "",
        "o": false,
        "h": [
          "SELECT quyết định mỗi dòng kết quả có cột nào; có thể tính biểu thức. Dấu * chọn tất cả cột.",
          "Cú pháp: SELECT cột1, biểu_thức FROM bảng"
        ]
      },
      {
        "t": "Lấy MaPB từ bảng phòng.",
        "a": "SELECT MaPB FROM PhongBan",
        "m": "",
        "o": false,
        "h": [
          "FROM xác định nguồn dữ liệu trước khi lọc và chọn cột. Khi nối, FROM chứa tập bảng và quan hệ nối.",
          "Cú pháp: SELECT cột FROM bảng"
        ]
      },
      {
        "t": "Lấy MaNV,SoGio từ bảng phân công.",
        "a": "SELECT MaNV,SoGio FROM PhanCong",
        "m": "",
        "o": false,
        "h": [
          "FROM xác định nguồn dữ liệu trước khi lọc và chọn cột. Khi nối, FROM chứa tập bảng và quan hệ nối.",
          "Cú pháp: SELECT cột FROM bảng"
        ]
      },
      {
        "t": "Lấy TenDA dưới tên TenDuAn.",
        "a": "SELECT TenDA AS TenDuAn FROM DuAn",
        "m": "",
        "o": false,
        "h": [
          "AS đặt bí danh cột hoặc bảng, không đổi cấu trúc thật. Bí danh cột dùng được trong ORDER BY nhưng thường không dùng trong WHERE cùng cấp.",
          "Cú pháp: SELECT cột AS bí_danh FROM bảng AS b"
        ]
      },
      {
        "t": "Lấy MaNV và Luong*12 đặt tên QuyNam.",
        "a": "SELECT MaNV,Luong*12 AS QuyNam FROM NhanVien",
        "m": "",
        "o": false,
        "h": [
          "AS đặt bí danh cột hoặc bảng, không đổi cấu trúc thật. Bí danh cột dùng được trong ORDER BY nhưng thường không dùng trong WHERE cùng cấp.",
          "Cú pháp: SELECT cột AS bí_danh FROM bảng AS b"
        ]
      }
    ]
  },
  {
    "name": "ORDER BY, ASC, DESC",
    "ts": [
      [
        "ORDER BY",
        "ORDER BY sắp xếp kết quả cuối; không có ORDER BY thì thứ tự dòng không được đảm bảo.",
        "SELECT cột FROM bảng ORDER BY cột1, cột2",
        "SELECT MaNV,Luong FROM NhanVien ORDER BY Luong,MaNV",
        "",
        "Khi đồng hạng cần tiêu chí phụ để kết quả ổn định.",
        "NhanVien"
      ],
      [
        "ASC",
        "ASC nghĩa là tăng dần, mặc định nếu không ghi chiều.",
        "ORDER BY cột ASC",
        "SELECT MaPB,TenPB FROM PhongBan ORDER BY MaPB ASC",
        "",
        "ASC không phải DESC; không dựa vào thứ tự lưu vật lý.",
        "PhongBan"
      ],
      [
        "DESC",
        "DESC nghĩa là giảm dần; mỗi cột có chiều riêng.",
        "ORDER BY cột1 DESC, cột2 ASC",
        "SELECT MaDA,NganSach FROM DuAn ORDER BY NganSach DESC,MaDA ASC",
        "",
        "DESC chỉ áp dụng cho cột ngay trước nó.",
        "DuAn"
      ]
    ],
    "qs": [
      {
        "t": "Lấy MaDA,NganSach tăng dần theo ngân sách rồi mã.",
        "a": "SELECT MaDA,NganSach FROM DuAn ORDER BY NganSach,MaDA",
        "m": "",
        "o": true,
        "h": [
          "ORDER BY sắp xếp kết quả cuối; không có ORDER BY thì thứ tự dòng không được đảm bảo.",
          "Cú pháp: SELECT cột FROM bảng ORDER BY cột1, cột2"
        ]
      },
      {
        "t": "Lấy MaNV,NgayVao theo ngày rồi mã tăng.",
        "a": "SELECT MaNV,NgayVao FROM NhanVien ORDER BY NgayVao,MaNV",
        "m": "",
        "o": true,
        "h": [
          "ORDER BY sắp xếp kết quả cuối; không có ORDER BY thì thứ tự dòng không được đảm bảo.",
          "Cú pháp: SELECT cột FROM bảng ORDER BY cột1, cột2"
        ]
      },
      {
        "t": "Lấy MaNV,Luong tăng dần theo lương rồi mã.",
        "a": "SELECT MaNV,Luong FROM NhanVien ORDER BY Luong ASC,MaNV ASC",
        "m": "",
        "o": true,
        "h": [
          "ASC nghĩa là tăng dần, mặc định nếu không ghi chiều.",
          "Cú pháp: ORDER BY cột ASC"
        ]
      },
      {
        "t": "Lấy MaDA,TenDA tăng dần theo mã.",
        "a": "SELECT MaDA,TenDA FROM DuAn ORDER BY MaDA ASC",
        "m": "",
        "o": true,
        "h": [
          "ASC nghĩa là tăng dần, mặc định nếu không ghi chiều.",
          "Cú pháp: ORDER BY cột ASC"
        ]
      },
      {
        "t": "Lấy MaNV,NgayVao mới nhất trước rồi mã nhỏ.",
        "a": "SELECT MaNV,NgayVao FROM NhanVien ORDER BY NgayVao DESC,MaNV",
        "m": "",
        "o": true,
        "h": [
          "DESC nghĩa là giảm dần; mỗi cột có chiều riêng.",
          "Cú pháp: ORDER BY cột1 DESC, cột2 ASC"
        ]
      },
      {
        "t": "Lấy MaNV,Luong cao trước rồi mã nhỏ.",
        "a": "SELECT MaNV,Luong FROM NhanVien ORDER BY Luong DESC,MaNV",
        "m": "",
        "o": true,
        "h": [
          "DESC nghĩa là giảm dần; mỗi cột có chiều riêng.",
          "Cú pháp: ORDER BY cột1 DESC, cột2 ASC"
        ]
      }
    ]
  },
  {
    "name": "DISTINCT, TOP, TOP WITH TIES",
    "ts": [
      [
        "DISTINCT",
        "DISTINCT loại trùng trên toàn bộ tổ hợp cột kết quả, không chỉ cột đầu tiên.",
        "SELECT DISTINCT cột FROM bảng",
        "SELECT DISTINCT ThanhPho FROM NhanVien",
        "",
        "Thêm MaNV vào SELECT khiến các dòng khác nhau.",
        "NhanVien"
      ],
      [
        "TOP",
        "TOP giới hạn số dòng. SQL Server cũng hỗ trợ TOP (n) PERCENT; sandbox chỉ hỗ trợ số dòng.",
        "SELECT TOP (n) cột FROM bảng ORDER BY cột DESC",
        "SELECT TOP (3) MaDA,NganSach FROM DuAn ORDER BY NganSach DESC,MaDA",
        "",
        "Thiếu ORDER BY không đảm bảo nhóm cao nhất; TOP không phải LIMIT trong SSMS.",
        "DuAn"
      ],
      [
        "TOP WITH TIES",
        "WITH TIES giữ tất cả dòng đồng hạng với dòng thứ n theo toàn bộ ORDER BY. Không thêm mã duy nhất nếu muốn giữ đồng hạng lương. Trong bài luyện, dùng RANK tương đương để chạy trên sandbox.",
        "SELECT TOP (n) WITH TIES cột FROM bảng ORDER BY cột DESC",
        "WITH X AS (SELECT MaNV,Luong,RANK() OVER(ORDER BY Luong DESC) AS r FROM NhanVien) SELECT MaNV,Luong FROM X WHERE r<=4 ORDER BY Luong DESC,MaNV",
        "",
        "RANK có khoảng trống; DENSE_RANK không tương đương TOP WITH TIES. Ví dụ đang dùng cách tương đương, không phải hỗ trợ trực tiếp mọi cú pháp TOP WITH TIES.",
        "NhanVien"
      ]
    ],
    "qs": [
      {
        "t": "Lấy các mã phòng khác nhau trong NhanVien.",
        "a": "SELECT DISTINCT MaPB FROM NhanVien",
        "m": "",
        "o": false,
        "h": [
          "DISTINCT loại trùng trên toàn bộ tổ hợp cột kết quả, không chỉ cột đầu tiên.",
          "Cú pháp: SELECT DISTINCT cột FROM bảng"
        ]
      },
      {
        "t": "Lấy các cặp phòng và thành phố khác nhau.",
        "a": "SELECT DISTINCT MaPB,ThanhPho FROM NhanVien",
        "m": "",
        "o": false,
        "h": [
          "DISTINCT loại trùng trên toàn bộ tổ hợp cột kết quả, không chỉ cột đầu tiên.",
          "Cú pháp: SELECT DISTINCT cột FROM bảng"
        ]
      },
      {
        "t": "Lấy 2 dự án ngân sách nhỏ nhất, mã tăng khi hòa.",
        "a": "SELECT TOP (2) MaDA,NganSach FROM DuAn ORDER BY NganSach,MaDA",
        "m": "",
        "o": true,
        "h": [
          "TOP giới hạn số dòng. SQL Server cũng hỗ trợ TOP (n) PERCENT; sandbox chỉ hỗ trợ số dòng.",
          "Cú pháp: SELECT TOP (n) cột FROM bảng ORDER BY cột DESC"
        ]
      },
      {
        "t": "Lấy 4 nhân viên lương cao nhất, mã tăng khi hòa.",
        "a": "SELECT TOP (4) MaNV,Luong FROM NhanVien ORDER BY Luong DESC,MaNV",
        "m": "",
        "o": true,
        "h": [
          "TOP giới hạn số dòng. SQL Server cũng hỗ trợ TOP (n) PERCENT; sandbox chỉ hỗ trợ số dòng.",
          "Cú pháp: SELECT TOP (n) cột FROM bảng ORDER BY cột DESC"
        ]
      },
      {
        "t": "Lấy MaNV,Luong top 3 mức theo vị trí, giữ đồng hạng; dùng RANK, sắp lương giảm rồi mã tăng.",
        "a": "WITH X AS (SELECT MaNV,Luong,RANK() OVER(ORDER BY Luong DESC) r FROM NhanVien) SELECT MaNV,Luong FROM X WHERE r<=3 ORDER BY Luong DESC,MaNV",
        "m": "",
        "o": true,
        "h": [
          "WITH TIES giữ tất cả dòng đồng hạng với dòng thứ n theo toàn bộ ORDER BY. Không thêm mã duy nhất nếu muốn giữ đồng hạng lương. Trong bài luyện, dùng RANK tương đương để chạy trên sandbox.",
          "Cú pháp: SELECT TOP (n) WITH TIES cột FROM bảng ORDER BY cột DESC"
        ]
      },
      {
        "t": "Lấy MaNV,Luong 5 vị trí thấp nhất, giữ đồng hạng; dùng RANK, lương tăng rồi mã tăng.",
        "a": "WITH X AS (SELECT MaNV,Luong,RANK() OVER(ORDER BY Luong) r FROM NhanVien) SELECT MaNV,Luong FROM X WHERE r<=5 ORDER BY Luong,MaNV",
        "m": "",
        "o": true,
        "h": [
          "WITH TIES giữ tất cả dòng đồng hạng với dòng thứ n theo toàn bộ ORDER BY. Không thêm mã duy nhất nếu muốn giữ đồng hạng lương. Trong bài luyện, dùng RANK tương đương để chạy trên sandbox.",
          "Cú pháp: SELECT TOP (n) WITH TIES cột FROM bảng ORDER BY cột DESC"
        ]
      }
    ]
  },
  {
    "name": "Toán tử so sánh, AND, OR, NOT",
    "ts": [
      [
        "So sánh",
        "= là bằng, <> hoặc != khác, >/< loại biên, >=/<= gồm biên. So sánh NULL bằng IS NULL.",
        "WHERE cột toán_tử giá_trị",
        "SELECT MaNV,Luong FROM NhanVien WHERE Luong>=19000000",
        "",
        "Không viết == trong T-SQL, không dùng = NULL.",
        "NhanVien"
      ],
      [
        "AND và OR",
        "AND đòi cả hai điều kiện đúng; OR chỉ cần ít nhất một đúng. AND được xử lý trước OR; ngoặc thể hiện ý định.",
        "WHERE (điều_kiện1 OR điều_kiện2) AND điều_kiện3",
        "SELECT MaNV FROM NhanVien WHERE (MaPB=1 OR MaPB=2) AND Luong>=16000000",
        "",
        "Thiếu ngoặc làm một nhánh OR bỏ qua điều kiện lương.",
        "NhanVien"
      ],
      [
        "NOT",
        "NOT phủ định biểu thức; NULL dẫn đến UNKNOWN, không phải TRUE. Dùng IS NOT NULL khi cần có giá trị.",
        "WHERE NOT (điều_kiện)",
        "SELECT MaNV FROM NhanVien WHERE NOT (MaPB=1)",
        "",
        "NOT (MaPB=1) không gồm MaPB NULL.",
        "NhanVien"
      ]
    ],
    "qs": [
      {
        "t": "Lấy MaNV có lương lớn hơn 20 triệu.",
        "a": "SELECT MaNV FROM NhanVien WHERE Luong>20000000",
        "m": "",
        "o": false,
        "h": [
          "= là bằng, <> hoặc != khác, >/< loại biên, >=/<= gồm biên. So sánh NULL bằng IS NULL.",
          "Cú pháp: WHERE cột toán_tử giá_trị"
        ]
      },
      {
        "t": "Lấy MaDA có ngân sách khác 80 triệu.",
        "a": "SELECT MaDA FROM DuAn WHERE NganSach<>80000000",
        "m": "",
        "o": false,
        "h": [
          "= là bằng, <> hoặc != khác, >/< loại biên, >=/<= gồm biên. So sánh NULL bằng IS NULL.",
          "Cú pháp: WHERE cột toán_tử giá_trị"
        ]
      },
      {
        "t": "Lấy MaNV phòng 1 và lương trên 15 triệu.",
        "a": "SELECT MaNV FROM NhanVien WHERE MaPB=1 AND Luong>15000000",
        "m": "",
        "o": false,
        "h": [
          "AND đòi cả hai điều kiện đúng; OR chỉ cần ít nhất một đúng. AND được xử lý trước OR; ngoặc thể hiện ý định.",
          "Cú pháp: WHERE (điều_kiện1 OR điều_kiện2) AND điều_kiện3"
        ]
      },
      {
        "t": "Lấy MaNV phòng 2 hoặc 3, lương từ 18 triệu.",
        "a": "SELECT MaNV FROM NhanVien WHERE (MaPB=2 OR MaPB=3) AND Luong>=18000000",
        "m": "",
        "o": false,
        "h": [
          "AND đòi cả hai điều kiện đúng; OR chỉ cần ít nhất một đúng. AND được xử lý trước OR; ngoặc thể hiện ý định.",
          "Cú pháp: WHERE (điều_kiện1 OR điều_kiện2) AND điều_kiện3"
        ]
      },
      {
        "t": "Lấy MaNV không thuộc phòng 2, kể cả chưa có phòng.",
        "a": "SELECT MaNV FROM NhanVien WHERE MaPB<>2 OR MaPB IS NULL",
        "m": "",
        "o": false,
        "h": [
          "NOT phủ định biểu thức; NULL dẫn đến UNKNOWN, không phải TRUE. Dùng IS NOT NULL khi cần có giá trị.",
          "Cú pháp: WHERE NOT (điều_kiện)"
        ]
      },
      {
        "t": "Lấy MaNV có thưởng không NULL.",
        "a": "SELECT MaNV FROM NhanVien WHERE Thuong IS NOT NULL",
        "m": "",
        "o": false,
        "h": [
          "NOT phủ định biểu thức; NULL dẫn đến UNKNOWN, không phải TRUE. Dùng IS NOT NULL khi cần có giá trị.",
          "Cú pháp: WHERE NOT (điều_kiện)"
        ]
      }
    ]
  },
  {
    "name": "LIKE, IN và BETWEEN",
    "ts": [
      [
        "LIKE, %, _",
        "LIKE tìm mẫu chuỗi; % khớp 0 hoặc nhiều ký tự, _ đúng một ký tự. Collation SQL Server có thể ảnh hưởng hoa thường và dấu.",
        "WHERE cột LIKE N'mẫu%'",
        "SELECT MaNV,HoTen FROM NhanVien WHERE HoTen LIKE N'Nguyễn %'",
        "",
        "Không dùng * thay %; _ không khớp nhiều ký tự.",
        "NhanVien"
      ],
      [
        "IN",
        "IN kiểm tra giá trị thuộc danh sách; có thể dùng truy vấn con một cột. NOT IN với NULL có thể không trả kết quả mong muốn.",
        "WHERE cột IN (giá_trị1, giá_trị2)",
        "SELECT MaNV FROM NhanVien WHERE MaPB IN (1,3)",
        "",
        "Không đặt cả danh sách vào một chuỗi.",
        "NhanVien"
      ],
      [
        "BETWEEN",
        "BETWEEN gồm cả hai đầu. Với DATETIME2, nên dùng khoảng nửa mở khi lọc cả ngày/tháng.",
        "WHERE cột BETWEEN đầu AND cuối",
        "SELECT MaNV,Luong FROM NhanVien WHERE Luong BETWEEN 15000000 AND 20000000",
        "",
        "Đảo đầu và cuối hoặc quên bao gồm biên.",
        "NhanVien"
      ]
    ],
    "qs": [
      {
        "t": "Lấy MaNV,HoTen kết thúc bằng 'An'.",
        "a": "SELECT MaNV,HoTen FROM NhanVien WHERE HoTen LIKE N'%An'",
        "m": "",
        "o": false,
        "h": [
          "LIKE tìm mẫu chuỗi; % khớp 0 hoặc nhiều ký tự, _ đúng một ký tự. Collation SQL Server có thể ảnh hưởng hoa thường và dấu.",
          "Cú pháp: WHERE cột LIKE N'mẫu%'"
        ]
      },
      {
        "t": "Lấy MaNV,HoTen có phần sau họ Phạm đúng 2 ký tự.",
        "a": "SELECT MaNV,HoTen FROM NhanVien WHERE HoTen LIKE N'Phạm __'",
        "m": "",
        "o": false,
        "h": [
          "LIKE tìm mẫu chuỗi; % khớp 0 hoặc nhiều ký tự, _ đúng một ký tự. Collation SQL Server có thể ảnh hưởng hoa thường và dấu.",
          "Cú pháp: WHERE cột LIKE N'mẫu%'"
        ]
      },
      {
        "t": "Lấy MaNV ở Hà Nội hoặc Huế.",
        "a": "SELECT MaNV FROM NhanVien WHERE ThanhPho IN (N'Hà Nội',N'Huế')",
        "m": "",
        "o": false,
        "h": [
          "IN kiểm tra giá trị thuộc danh sách; có thể dùng truy vấn con một cột. NOT IN với NULL có thể không trả kết quả mong muốn.",
          "Cú pháp: WHERE cột IN (giá_trị1, giá_trị2)"
        ]
      },
      {
        "t": "Lấy MaDA ngân sách 40 hoặc 60 triệu.",
        "a": "SELECT MaDA FROM DuAn WHERE NganSach IN (40000000,60000000)",
        "m": "",
        "o": false,
        "h": [
          "IN kiểm tra giá trị thuộc danh sách; có thể dùng truy vấn con một cột. NOT IN với NULL có thể không trả kết quả mong muốn.",
          "Cú pháp: WHERE cột IN (giá_trị1, giá_trị2)"
        ]
      },
      {
        "t": "Lấy MaNV lương từ 12 đến 18 triệu.",
        "a": "SELECT MaNV FROM NhanVien WHERE Luong BETWEEN 12000000 AND 18000000",
        "m": "",
        "o": false,
        "h": [
          "BETWEEN gồm cả hai đầu. Với DATETIME2, nên dùng khoảng nửa mở khi lọc cả ngày/tháng.",
          "Cú pháp: WHERE cột BETWEEN đầu AND cuối"
        ]
      },
      {
        "t": "Lấy MaDA ngân sách từ 60 đến 95 triệu.",
        "a": "SELECT MaDA FROM DuAn WHERE NganSach BETWEEN 60000000 AND 95000000",
        "m": "",
        "o": false,
        "h": [
          "BETWEEN gồm cả hai đầu. Với DATETIME2, nên dùng khoảng nửa mở khi lọc cả ngày/tháng.",
          "Cú pháp: WHERE cột BETWEEN đầu AND cuối"
        ]
      }
    ]
  },
  {
    "name": "Khóa chính, khóa ngoại, khóa ghép",
    "ts": [
      [
        "PRIMARY KEY",
        "Khóa chính xác định duy nhất một dòng; không NULL, có thể gồm nhiều cột. Một bảng chỉ có một ràng buộc PK.",
        "CREATE TABLE T (Ma INT PRIMARY KEY)",
        "SELECT MaNV,COUNT(*) FROM NhanVien GROUP BY MaNV HAVING COUNT(*)>1",
        "",
        "Không tạo hai PRIMARY KEY riêng; truy vấn mẫu phát hiện trùng nhưng không thay cho ràng buộc.",
        "NhanVien"
      ],
      [
        "FOREIGN KEY",
        "FK buộc giá trị tham chiếu khóa hợp lệ ở bảng cha, trừ NULL nếu cho phép. Quan hệ NhanVien.MaPB → PhongBan.MaPB.",
        "FOREIGN KEY (MaPB) REFERENCES PhongBan(MaPB)",
        "SELECT n.MaNV FROM NhanVien n LEFT JOIN PhongBan p ON n.MaPB=p.MaPB WHERE n.MaPB IS NOT NULL AND p.MaPB IS NULL",
        "",
        "NULL FK không phải bản ghi mồ côi; không kiểm tra sai hướng.",
        "NhanVien"
      ],
      [
        "Khóa ghép",
        "Khóa ghép là một khóa có nhiều cột; từng cột có thể lặp nhưng tổ hợp phải duy nhất. PhanCong dùng MaNV,MaDA.",
        "PRIMARY KEY (MaNV,MaDA)",
        "SELECT MaNV,MaDA,COUNT(*) FROM PhanCong GROUP BY MaNV,MaDA HAVING COUNT(*)>1",
        "",
        "Không yêu cầu từng cột của khóa ghép tự nó duy nhất.",
        "PhanCong"
      ]
    ],
    "qs": [
      {
        "t": "Kiểm tra MaPB trùng trong PhongBan, trả MaPB và số dòng.",
        "a": "SELECT MaPB,COUNT(*) FROM PhongBan GROUP BY MaPB HAVING COUNT(*)>1",
        "m": "",
        "o": false,
        "h": [
          "Khóa chính xác định duy nhất một dòng; không NULL, có thể gồm nhiều cột. Một bảng chỉ có một ràng buộc PK.",
          "Cú pháp: CREATE TABLE T (Ma INT PRIMARY KEY)"
        ]
      },
      {
        "t": "Kiểm tra MaDA trùng trong DuAn, trả MaDA và số dòng.",
        "a": "SELECT MaDA,COUNT(*) FROM DuAn GROUP BY MaDA HAVING COUNT(*)>1",
        "m": "",
        "o": false,
        "h": [
          "Khóa chính xác định duy nhất một dòng; không NULL, có thể gồm nhiều cột. Một bảng chỉ có một ràng buộc PK.",
          "Cú pháp: CREATE TABLE T (Ma INT PRIMARY KEY)"
        ]
      },
      {
        "t": "Kiểm tra phân công có MaDA không tồn tại, trả c.MaDA.",
        "a": "SELECT c.MaDA FROM PhanCong c LEFT JOIN DuAn d ON c.MaDA=d.MaDA WHERE d.MaDA IS NULL",
        "m": "",
        "o": false,
        "h": [
          "FK buộc giá trị tham chiếu khóa hợp lệ ở bảng cha, trừ NULL nếu cho phép. Quan hệ NhanVien.MaPB → PhongBan.MaPB.",
          "Cú pháp: FOREIGN KEY (MaPB) REFERENCES PhongBan(MaPB)"
        ]
      },
      {
        "t": "Kiểm tra MaQL khác NULL nhưng quản lý không tồn tại, trả MaNV.",
        "a": "SELECT n.MaNV FROM NhanVien n LEFT JOIN NhanVien q ON n.MaQL=q.MaNV WHERE n.MaQL IS NOT NULL AND q.MaNV IS NULL",
        "m": "",
        "o": false,
        "h": [
          "FK buộc giá trị tham chiếu khóa hợp lệ ở bảng cha, trừ NULL nếu cho phép. Quan hệ NhanVien.MaPB → PhongBan.MaPB.",
          "Cú pháp: FOREIGN KEY (MaPB) REFERENCES PhongBan(MaPB)"
        ]
      },
      {
        "t": "Đếm số dự án mỗi nhân viên có phân công, trả MaNV và số dự án.",
        "a": "SELECT MaNV,COUNT(DISTINCT MaDA) FROM PhanCong GROUP BY MaNV",
        "m": "",
        "o": false,
        "h": [
          "Khóa ghép là một khóa có nhiều cột; từng cột có thể lặp nhưng tổ hợp phải duy nhất. PhanCong dùng MaNV,MaDA.",
          "Cú pháp: PRIMARY KEY (MaNV,MaDA)"
        ]
      },
      {
        "t": "Đếm số nhân viên từng dự án, trả MaDA và số nhân viên.",
        "a": "SELECT MaDA,COUNT(DISTINCT MaNV) FROM PhanCong GROUP BY MaDA",
        "m": "",
        "o": false,
        "h": [
          "Khóa ghép là một khóa có nhiều cột; từng cột có thể lặp nhưng tổ hợp phải duy nhất. PhanCong dùng MaNV,MaDA.",
          "Cú pháp: PRIMARY KEY (MaNV,MaDA)"
        ]
      }
    ]
  },
  {
    "name": "UNIQUE, CHECK, DEFAULT, IDENTITY",
    "ts": [
      [
        "UNIQUE",
        "UNIQUE ngăn giá trị hoặc tổ hợp trùng; khác PK ở chỗ có thể có nhiều UNIQUE và quy tắc NULL tùy hệ quản trị. SQL Server UNIQUE một cột chỉ cho một NULL.",
        "CREATE TABLE T (Email NVARCHAR(100) UNIQUE)",
        "SELECT HoTen,COUNT(*) FROM NhanVien GROUP BY HoTen HAVING COUNT(*)>1",
        "",
        "SQLite khác SQL Server về UNIQUE với NULL; chạy DDL chính xác trong SSMS.",
        "NhanVien"
      ],
      [
        "CHECK và DEFAULT",
        "CHECK kiểm tra điều kiện khi ghi dữ liệu; DEFAULT cung cấp giá trị khi bỏ qua cột hoặc dùng DEFAULT. CHECK có thể cho UNKNOWN qua; kết hợp NOT NULL khi cần.",
        "Luong DECIMAL(18,2) NOT NULL CHECK(Luong>=0), Thuong INT DEFAULT 0",
        "SELECT MaNV FROM NhanVien WHERE Luong<0 OR Luong IS NULL",
        "",
        "DEFAULT không thay thế NULL khi người dùng ghi NULL rõ ràng.",
        "NhanVien"
      ],
      [
        "IDENTITY",
        "IDENTITY(seed,increment) sinh số tự động trong SQL Server, không bảo đảm liên tục hoặc duy nhất nếu không có khóa/ràng buộc. Không dùng MAX+1 để cấp mã đồng thời.",
        "CREATE TABLE T (Ma INT IDENTITY(1,1) PRIMARY KEY)",
        "SELECT MIN(MaNV),MAX(MaNV),COUNT(*) FROM NhanVien",
        "",
        "IDENTITY không phải PRIMARY KEY và không đảm bảo không có khoảng trống. Tạo IDENTITY trong SSMS.",
        "NhanVien"
      ]
    ],
    "qs": [
      {
        "t": "Tìm tên phòng bị trùng, trả tên và số lần.",
        "a": "SELECT TenPB,COUNT(*) FROM PhongBan GROUP BY TenPB HAVING COUNT(*)>1",
        "m": "",
        "o": false,
        "h": [
          "UNIQUE ngăn giá trị hoặc tổ hợp trùng; khác PK ở chỗ có thể có nhiều UNIQUE và quy tắc NULL tùy hệ quản trị. SQL Server UNIQUE một cột chỉ cho một NULL.",
          "Cú pháp: CREATE TABLE T (Email NVARCHAR(100) UNIQUE)"
        ]
      },
      {
        "t": "Tìm tên dự án bị trùng, trả tên và số lần.",
        "a": "SELECT TenDA,COUNT(*) FROM DuAn GROUP BY TenDA HAVING COUNT(*)>1",
        "m": "",
        "o": false,
        "h": [
          "UNIQUE ngăn giá trị hoặc tổ hợp trùng; khác PK ở chỗ có thể có nhiều UNIQUE và quy tắc NULL tùy hệ quản trị. SQL Server UNIQUE một cột chỉ cho một NULL.",
          "Cú pháp: CREATE TABLE T (Email NVARCHAR(100) UNIQUE)"
        ]
      },
      {
        "t": "Tìm phân công có số giờ âm hoặc NULL, trả MaNV,MaDA.",
        "a": "SELECT MaNV,MaDA FROM PhanCong WHERE SoGio<0 OR SoGio IS NULL",
        "m": "",
        "o": false,
        "h": [
          "CHECK kiểm tra điều kiện khi ghi dữ liệu; DEFAULT cung cấp giá trị khi bỏ qua cột hoặc dùng DEFAULT. CHECK có thể cho UNKNOWN qua; kết hợp NOT NULL khi cần.",
          "Cú pháp: Luong DECIMAL(18,2) NOT NULL CHECK(Luong>=0), Thuong INT DEFAULT 0"
        ]
      },
      {
        "t": "Tìm dự án ngân sách âm hoặc NULL, trả MaDA.",
        "a": "SELECT MaDA FROM DuAn WHERE NganSach<0 OR NganSach IS NULL",
        "m": "",
        "o": false,
        "h": [
          "CHECK kiểm tra điều kiện khi ghi dữ liệu; DEFAULT cung cấp giá trị khi bỏ qua cột hoặc dùng DEFAULT. CHECK có thể cho UNKNOWN qua; kết hợp NOT NULL khi cần.",
          "Cú pháp: Luong DECIMAL(18,2) NOT NULL CHECK(Luong>=0), Thuong INT DEFAULT 0"
        ]
      },
      {
        "t": "Lấy mã phòng nhỏ nhất, lớn nhất và tổng số phòng.",
        "a": "SELECT MIN(MaPB),MAX(MaPB),COUNT(*) FROM PhongBan",
        "m": "",
        "o": false,
        "h": [
          "IDENTITY(seed,increment) sinh số tự động trong SQL Server, không bảo đảm liên tục hoặc duy nhất nếu không có khóa/ràng buộc. Không dùng MAX+1 để cấp mã đồng thời.",
          "Cú pháp: CREATE TABLE T (Ma INT IDENTITY(1,1) PRIMARY KEY)"
        ]
      },
      {
        "t": "Lấy mã dự án nhỏ nhất, lớn nhất và tổng số dự án.",
        "a": "SELECT MIN(MaDA),MAX(MaDA),COUNT(*) FROM DuAn",
        "m": "",
        "o": false,
        "h": [
          "IDENTITY(seed,increment) sinh số tự động trong SQL Server, không bảo đảm liên tục hoặc duy nhất nếu không có khóa/ràng buộc. Không dùng MAX+1 để cấp mã đồng thời.",
          "Cú pháp: CREATE TABLE T (Ma INT IDENTITY(1,1) PRIMARY KEY)"
        ]
      }
    ]
  },
  {
    "name": "INNER JOIN, LEFT JOIN, RIGHT JOIN",
    "ts": [
      [
        "INNER JOIN",
        "INNER JOIN chỉ giữ cặp dòng thỏa điều kiện ON. Nếu một khóa khớp nhiều dòng, kết quả có thể nhân bản.",
        "FROM bảngA a INNER JOIN bảngB b ON a.FK=b.PK",
        "SELECT n.MaNV,p.TenPB FROM NhanVien n INNER JOIN PhongBan p ON n.MaPB=p.MaPB",
        "",
        "Quên ON hoặc nối tên thay vì mã.",
        "NhanVien"
      ],
      [
        "LEFT JOIN",
        "LEFT JOIN giữ mọi dòng bảng trái; không khớp thì cột phải là NULL.",
        "FROM bảngA a LEFT JOIN bảngB b ON điều_kiện",
        "SELECT p.MaPB,n.MaNV FROM PhongBan p LEFT JOIN NhanVien n ON p.MaPB=n.MaPB",
        "",
        "WHERE lọc cột phải có thể loại dòng NULL, làm mất phòng trống.",
        "PhongBan"
      ],
      [
        "RIGHT JOIN",
        "RIGHT JOIN giữ mọi dòng bảng phải; tương đương đổi thứ tự hai bảng rồi LEFT JOIN.",
        "FROM bảngA a RIGHT JOIN bảngB b ON điều_kiện",
        "SELECT n.MaNV,p.MaPB FROM NhanVien n RIGHT JOIN PhongBan p ON n.MaPB=p.MaPB",
        "",
        "Xác định đúng bên cần giữ; nếu engine không hỗ trợ RIGHT JOIN, đổi sang LEFT JOIN.",
        "PhongBan"
      ]
    ],
    "qs": [
      {
        "t": "Lấy mã nhân viên và tên dự án mỗi phân công.",
        "a": "SELECT c.MaNV,d.TenDA FROM PhanCong c INNER JOIN DuAn d ON c.MaDA=d.MaDA",
        "m": "",
        "o": false,
        "h": [
          "INNER JOIN chỉ giữ cặp dòng thỏa điều kiện ON. Nếu một khóa khớp nhiều dòng, kết quả có thể nhân bản.",
          "Cú pháp: FROM bảngA a INNER JOIN bảngB b ON a.FK=b.PK"
        ]
      },
      {
        "t": "Lấy tên nhân viên và số giờ mỗi phân công.",
        "a": "SELECT n.HoTen,c.SoGio FROM NhanVien n INNER JOIN PhanCong c ON n.MaNV=c.MaNV",
        "m": "",
        "o": false,
        "h": [
          "INNER JOIN chỉ giữ cặp dòng thỏa điều kiện ON. Nếu một khóa khớp nhiều dòng, kết quả có thể nhân bản.",
          "Cú pháp: FROM bảngA a INNER JOIN bảngB b ON a.FK=b.PK"
        ]
      },
      {
        "t": "Lấy MaNV và tên phòng của mọi nhân viên.",
        "a": "SELECT n.MaNV,p.TenPB FROM NhanVien n LEFT JOIN PhongBan p ON n.MaPB=p.MaPB",
        "m": "",
        "o": false,
        "h": [
          "LEFT JOIN giữ mọi dòng bảng trái; không khớp thì cột phải là NULL.",
          "Cú pháp: FROM bảngA a LEFT JOIN bảngB b ON điều_kiện"
        ]
      },
      {
        "t": "Lấy MaDA dự án chưa có phân công.",
        "a": "SELECT d.MaDA FROM DuAn d LEFT JOIN PhanCong c ON d.MaDA=c.MaDA WHERE c.MaDA IS NULL",
        "m": "",
        "o": false,
        "h": [
          "LEFT JOIN giữ mọi dòng bảng trái; không khớp thì cột phải là NULL.",
          "Cú pháp: FROM bảngA a LEFT JOIN bảngB b ON điều_kiện"
        ]
      },
      {
        "t": "Lấy c.MaNV,d.MaDA giữ mọi dự án bằng RIGHT JOIN hoặc LEFT JOIN tương đương.",
        "a": "SELECT c.MaNV,d.MaDA FROM DuAn d LEFT JOIN PhanCong c ON c.MaDA=d.MaDA",
        "m": "",
        "o": false,
        "h": [
          "RIGHT JOIN giữ mọi dòng bảng phải; tương đương đổi thứ tự hai bảng rồi LEFT JOIN.",
          "Cú pháp: FROM bảngA a RIGHT JOIN bảngB b ON điều_kiện"
        ]
      },
      {
        "t": "Lấy p.MaPB,n.MaNV giữ mọi nhân viên.",
        "a": "SELECT p.MaPB,n.MaNV FROM NhanVien n LEFT JOIN PhongBan p ON n.MaPB=p.MaPB",
        "m": "",
        "o": false,
        "h": [
          "RIGHT JOIN giữ mọi dòng bảng phải; tương đương đổi thứ tự hai bảng rồi LEFT JOIN.",
          "Cú pháp: FROM bảngA a RIGHT JOIN bảngB b ON điều_kiện"
        ]
      }
    ]
  },
  {
    "name": "FULL JOIN, CROSS JOIN, SELF JOIN",
    "ts": [
      [
        "FULL OUTER JOIN",
        "FULL OUTER JOIN giữ cả dòng khớp và dòng không khớp từ hai bên. Cột bên thiếu được điền NULL.",
        "FROM bảngA a FULL OUTER JOIN bảngB b ON điều_kiện",
        "SELECT n.MaNV,p.MaPB FROM NhanVien n FULL OUTER JOIN PhongBan p ON n.MaPB=p.MaPB",
        "",
        "UNION thay UNION ALL có thể loại bản ghi hợp lệ nếu mô phỏng bằng hai LEFT JOIN.",
        "NhanVien"
      ],
      [
        "CROSS JOIN",
        "CROSS JOIN tạo tích Descartes: m dòng nhân n dòng, không có ON. Dùng tạo mọi tổ hợp.",
        "FROM bảngA CROSS JOIN bảngB",
        "SELECT p.MaPB,d.MaDA FROM PhongBan p CROSS JOIN DuAn d",
        "",
        "Không vô tình tạo tích Descartes khi cần nối theo khóa.",
        "PhongBan"
      ],
      [
        "SELF JOIN",
        "SELF JOIN nối bảng với chính nó bằng hai bí danh, ví dụ nhân viên và quản lý. Có thể dùng INNER hoặc LEFT.",
        "FROM NhanVien n LEFT JOIN NhanVien q ON n.MaQL=q.MaNV",
        "SELECT n.HoTen,q.HoTen AS QuanLy FROM NhanVien n LEFT JOIN NhanVien q ON n.MaQL=q.MaNV",
        "",
        "Không đặt cùng bí danh; tránh nối MaNV với MaNV.",
        "NhanVien"
      ]
    ],
    "qs": [
      {
        "t": "Lấy MaNV,MaDA giữ cả nhân viên chưa phân công và phân công (FULL JOIN).",
        "a": "SELECT n.MaNV,c.MaDA FROM NhanVien n FULL OUTER JOIN PhanCong c ON n.MaNV=c.MaNV",
        "m": "",
        "o": false,
        "h": [
          "FULL OUTER JOIN giữ cả dòng khớp và dòng không khớp từ hai bên. Cột bên thiếu được điền NULL.",
          "Cú pháp: FROM bảngA a FULL OUTER JOIN bảngB b ON điều_kiện"
        ]
      },
      {
        "t": "Lấy p.MaPB,n.MaNV giữ cả phòng trống và nhân viên chưa có phòng.",
        "a": "SELECT p.MaPB,n.MaNV FROM PhongBan p FULL OUTER JOIN NhanVien n ON p.MaPB=n.MaPB",
        "m": "",
        "o": false,
        "h": [
          "FULL OUTER JOIN giữ cả dòng khớp và dòng không khớp từ hai bên. Cột bên thiếu được điền NULL.",
          "Cú pháp: FROM bảngA a FULL OUTER JOIN bảngB b ON điều_kiện"
        ]
      },
      {
        "t": "Đếm mọi cặp nhân viên và dự án.",
        "a": "SELECT COUNT(*) FROM NhanVien CROSS JOIN DuAn",
        "m": "",
        "o": false,
        "h": [
          "CROSS JOIN tạo tích Descartes: m dòng nhân n dòng, không có ON. Dùng tạo mọi tổ hợp.",
          "Cú pháp: FROM bảngA CROSS JOIN bảngB"
        ]
      },
      {
        "t": "Liệt kê mã phòng và mã dự án ngân sách trên 80 triệu.",
        "a": "SELECT p.MaPB,d.MaDA FROM PhongBan p CROSS JOIN DuAn d WHERE d.NganSach>80000000",
        "m": "",
        "o": false,
        "h": [
          "CROSS JOIN tạo tích Descartes: m dòng nhân n dòng, không có ON. Dùng tạo mọi tổ hợp.",
          "Cú pháp: FROM bảngA CROSS JOIN bảngB"
        ]
      },
      {
        "t": "Lấy mã và tên quản lý của mọi nhân viên.",
        "a": "SELECT n.MaNV,q.HoTen FROM NhanVien n LEFT JOIN NhanVien q ON n.MaQL=q.MaNV",
        "m": "",
        "o": false,
        "h": [
          "SELF JOIN nối bảng với chính nó bằng hai bí danh, ví dụ nhân viên và quản lý. Có thể dùng INNER hoặc LEFT.",
          "Cú pháp: FROM NhanVien n LEFT JOIN NhanVien q ON n.MaQL=q.MaNV"
        ]
      },
      {
        "t": "Lấy mã nhân viên và mã quản lý có tồn tại.",
        "a": "SELECT n.MaNV,q.MaNV FROM NhanVien n INNER JOIN NhanVien q ON n.MaQL=q.MaNV",
        "m": "",
        "o": false,
        "h": [
          "SELF JOIN nối bảng với chính nó bằng hai bí danh, ví dụ nhân viên và quản lý. Có thể dùng INNER hoặc LEFT.",
          "Cú pháp: FROM NhanVien n LEFT JOIN NhanVien q ON n.MaQL=q.MaNV"
        ]
      }
    ]
  },
  {
    "name": "COUNT và WHERE/HAVING",
    "ts": [
      [
        "COUNT(*), COUNT(cột), COUNT(DISTINCT)",
        "COUNT(*) đếm dòng, COUNT(cột) bỏ NULL, COUNT(DISTINCT cột) đếm giá trị khác nhau không NULL.",
        "SELECT COUNT(*),COUNT(cột),COUNT(DISTINCT cột) FROM bảng",
        "SELECT COUNT(*),COUNT(Thuong),COUNT(DISTINCT Thuong) FROM NhanVien",
        "",
        "COUNT(*) trong LEFT JOIN đếm cả dòng phòng trống; dùng COUNT(n.MaNV).",
        "NhanVien"
      ],
      [
        "GROUP BY",
        "GROUP BY gom dòng có cùng giá trị; mỗi dòng kết quả đại diện một nhóm. Cột không tổng hợp phải nằm trong GROUP BY trong SQL Server.",
        "SELECT cột_nhóm, SUM(cột) FROM bảng GROUP BY cột_nhóm",
        "SELECT MaDA,SUM(SoGio) FROM PhanCong GROUP BY MaDA",
        "",
        "SQLite có thể chấp nhận cột không GROUP BY mà SQL Server từ chối.",
        "PhanCong"
      ],
      [
        "WHERE và HAVING",
        "WHERE lọc dòng trước nhóm; HAVING lọc nhóm sau tổng hợp. Cả hai có thể dùng trong một truy vấn.",
        "FROM bảng WHERE điều_kiện GROUP BY cột HAVING COUNT(*)>=n",
        "SELECT MaPB,COUNT(*) FROM NhanVien WHERE Luong>=15000000 GROUP BY MaPB HAVING COUNT(*)>=2",
        "",
        "Không viết COUNT(*) trong WHERE cùng cấp.",
        "NhanVien"
      ]
    ],
    "qs": [
      {
        "t": "Đếm toàn bộ nhân viên, số có phòng và số phòng khác nhau.",
        "a": "SELECT COUNT(*),COUNT(MaPB),COUNT(DISTINCT MaPB) FROM NhanVien",
        "m": "",
        "o": false,
        "h": [
          "COUNT(*) đếm dòng, COUNT(cột) bỏ NULL, COUNT(DISTINCT cột) đếm giá trị khác nhau không NULL.",
          "Cú pháp: SELECT COUNT(*),COUNT(cột),COUNT(DISTINCT cột) FROM bảng"
        ]
      },
      {
        "t": "Trả từng MaPB và số nhân viên có thưởng không NULL.",
        "a": "SELECT MaPB,COUNT(Thuong) FROM NhanVien GROUP BY MaPB",
        "m": "",
        "o": false,
        "h": [
          "COUNT(*) đếm dòng, COUNT(cột) bỏ NULL, COUNT(DISTINCT cột) đếm giá trị khác nhau không NULL.",
          "Cú pháp: SELECT COUNT(*),COUNT(cột),COUNT(DISTINCT cột) FROM bảng"
        ]
      },
      {
        "t": "Lấy MaPB và tổng lương từng nhóm phòng.",
        "a": "SELECT MaPB,SUM(Luong) FROM NhanVien GROUP BY MaPB",
        "m": "",
        "o": false,
        "h": [
          "GROUP BY gom dòng có cùng giá trị; mỗi dòng kết quả đại diện một nhóm. Cột không tổng hợp phải nằm trong GROUP BY trong SQL Server.",
          "Cú pháp: SELECT cột_nhóm, SUM(cột) FROM bảng GROUP BY cột_nhóm"
        ]
      },
      {
        "t": "Lấy MaNV và tổng giờ phân công từng người.",
        "a": "SELECT MaNV,SUM(SoGio) FROM PhanCong GROUP BY MaNV",
        "m": "",
        "o": false,
        "h": [
          "GROUP BY gom dòng có cùng giá trị; mỗi dòng kết quả đại diện một nhóm. Cột không tổng hợp phải nằm trong GROUP BY trong SQL Server.",
          "Cú pháp: SELECT cột_nhóm, SUM(cột) FROM bảng GROUP BY cột_nhóm"
        ]
      },
      {
        "t": "Lấy MaDA và tổng giờ của dự án có tổng giờ trên 50.",
        "a": "SELECT MaDA,SUM(SoGio) FROM PhanCong GROUP BY MaDA HAVING SUM(SoGio)>50",
        "m": "",
        "o": false,
        "h": [
          "WHERE lọc dòng trước nhóm; HAVING lọc nhóm sau tổng hợp. Cả hai có thể dùng trong một truy vấn.",
          "Cú pháp: FROM bảng WHERE điều_kiện GROUP BY cột HAVING COUNT(*)>=n"
        ]
      },
      {
        "t": "Lấy MaPB, số người lương từ 18 triệu, chỉ nhóm có ít nhất 2 người đạt.",
        "a": "SELECT MaPB,COUNT(*) FROM NhanVien WHERE Luong>=18000000 GROUP BY MaPB HAVING COUNT(*)>=2",
        "m": "",
        "o": false,
        "h": [
          "WHERE lọc dòng trước nhóm; HAVING lọc nhóm sau tổng hợp. Cả hai có thể dùng trong một truy vấn.",
          "Cú pháp: FROM bảng WHERE điều_kiện GROUP BY cột HAVING COUNT(*)>=n"
        ]
      }
    ]
  },
  {
    "name": "Subquery, ANY/SOME, ALL",
    "ts": [
      [
        "Subquery",
        "Truy vấn con nằm trong truy vấn ngoài; scalar trả một giá trị, IN dùng tập một cột, EXISTS kiểm tra có dòng.",
        "WHERE cột > (SELECT AVG(cột) FROM bảng)",
        "SELECT MaNV,Luong FROM NhanVien WHERE Luong>(SELECT AVG(1.0*Luong) FROM NhanVien)",
        "",
        "Scalar subquery nhiều dòng bị lỗi ở SQL Server; dùng IN hoặc tổng hợp đúng.",
        "NhanVien"
      ],
      [
        "ANY / SOME",
        "x > ANY(tập) đúng nếu ít nhất một phép so sánh đúng; SOME đồng nghĩa ANY. Với WHERE, EXISTS là cách mô phỏng phù hợp vì UNKNOWN không được chọn.",
        "WHERE Luong > ANY (SELECT Luong FROM NhanVien WHERE MaPB=2)",
        "SELECT n.MaNV FROM NhanVien n WHERE EXISTS(SELECT 1 FROM NhanVien x WHERE x.MaPB=2 AND n.Luong>x.Luong)",
        "",
        "ANY không phải ALL. Sandbox dùng EXISTS tương đương trong WHERE, không thực thi trực tiếp ANY.",
        "NhanVien"
      ],
      [
        "ALL",
        "x > ALL(tập) đúng khi mọi phép so sánh đúng, kể cả tập rỗng; NULL có thể tạo UNKNOWN. Trong WHERE, mô phỏng bằng NOT EXISTS dòng vi phạm hoặc UNKNOWN.",
        "WHERE Luong > ALL (SELECT Luong FROM NhanVien WHERE MaPB=2)",
        "SELECT n.MaNV FROM NhanVien n WHERE NOT EXISTS(SELECT 1 FROM NhanVien x WHERE x.MaPB=2 AND (n.Luong<=x.Luong OR n.Luong IS NULL OR x.Luong IS NULL))",
        "",
        "Không thay ALL bằng MAX mà bỏ qua tập rỗng/NULL. Sandbox dùng NOT EXISTS.",
        "NhanVien"
      ]
    ],
    "qs": [
      {
        "t": "Lấy MaDA ngân sách cao hơn ngân sách trung bình.",
        "a": "SELECT MaDA FROM DuAn WHERE NganSach>(SELECT AVG(1.0*NganSach) FROM DuAn)",
        "m": "",
        "o": false,
        "h": [
          "Truy vấn con nằm trong truy vấn ngoài; scalar trả một giá trị, IN dùng tập một cột, EXISTS kiểm tra có dòng.",
          "Cú pháp: WHERE cột > (SELECT AVG(cột) FROM bảng)"
        ]
      },
      {
        "t": "Lấy MaNV chưa có phân công bằng NOT EXISTS.",
        "a": "SELECT n.MaNV FROM NhanVien n WHERE NOT EXISTS(SELECT 1 FROM PhanCong c WHERE c.MaNV=n.MaNV)",
        "m": "",
        "o": false,
        "h": [
          "Truy vấn con nằm trong truy vấn ngoài; scalar trả một giá trị, IN dùng tập một cột, EXISTS kiểm tra có dòng.",
          "Cú pháp: WHERE cột > (SELECT AVG(cột) FROM bảng)"
        ]
      },
      {
        "t": "Lấy MaNV lương lớn hơn ít nhất một người phòng 1 bằng EXISTS.",
        "a": "SELECT n.MaNV FROM NhanVien n WHERE EXISTS(SELECT 1 FROM NhanVien x WHERE x.MaPB=1 AND n.Luong>x.Luong)",
        "m": "",
        "o": false,
        "h": [
          "x > ANY(tập) đúng nếu ít nhất một phép so sánh đúng; SOME đồng nghĩa ANY. Với WHERE, EXISTS là cách mô phỏng phù hợp vì UNKNOWN không được chọn.",
          "Cú pháp: WHERE Luong > ANY (SELECT Luong FROM NhanVien WHERE MaPB=2)"
        ]
      },
      {
        "t": "Lấy MaDA ngân sách thấp hơn ít nhất một dự án có mã từ 3.",
        "a": "SELECT d.MaDA FROM DuAn d WHERE EXISTS(SELECT 1 FROM DuAn x WHERE x.MaDA>=3 AND d.NganSach<x.NganSach)",
        "m": "",
        "o": false,
        "h": [
          "x > ANY(tập) đúng nếu ít nhất một phép so sánh đúng; SOME đồng nghĩa ANY. Với WHERE, EXISTS là cách mô phỏng phù hợp vì UNKNOWN không được chọn.",
          "Cú pháp: WHERE Luong > ANY (SELECT Luong FROM NhanVien WHERE MaPB=2)"
        ]
      },
      {
        "t": "Lấy MaNV lương lớn hơn tất cả người phòng 3 bằng NOT EXISTS (lương mẫu không NULL).",
        "a": "SELECT n.MaNV FROM NhanVien n WHERE NOT EXISTS(SELECT 1 FROM NhanVien x WHERE x.MaPB=3 AND n.Luong<=x.Luong)",
        "m": "",
        "o": false,
        "h": [
          "x > ALL(tập) đúng khi mọi phép so sánh đúng, kể cả tập rỗng; NULL có thể tạo UNKNOWN. Trong WHERE, mô phỏng bằng NOT EXISTS dòng vi phạm hoặc UNKNOWN.",
          "Cú pháp: WHERE Luong > ALL (SELECT Luong FROM NhanVien WHERE MaPB=2)"
        ]
      },
      {
        "t": "Lấy MaDA ngân sách lớn hơn mọi dự án mã 1 hoặc 2.",
        "a": "SELECT d.MaDA FROM DuAn d WHERE NOT EXISTS(SELECT 1 FROM DuAn x WHERE x.MaDA IN(1,2) AND d.NganSach<=x.NganSach)",
        "m": "",
        "o": false,
        "h": [
          "x > ALL(tập) đúng khi mọi phép so sánh đúng, kể cả tập rỗng; NULL có thể tạo UNKNOWN. Trong WHERE, mô phỏng bằng NOT EXISTS dòng vi phạm hoặc UNKNOWN.",
          "Cú pháp: WHERE Luong > ALL (SELECT Luong FROM NhanVien WHERE MaPB=2)"
        ]
      }
    ]
  },
  {
    "name": "Hàm ngày và hàm chuỗi",
    "ts": [
      [
        "YEAR, MONTH, DAY, GETDATE, DATEADD, DATEDIFF",
        "YEAR/MONTH/DAY lấy thành phần ngày, GETDATE lấy ngày giờ hiện tại. DATEADD cộng đơn vị thời gian; DATEDIFF đếm số ranh giới đơn vị đi qua, không nhất thiết là thời lượng tròn.",
        "DATEADD(day,7,NgayVao); DATEDIFF(day,NgayVao,GETDATE())",
        "SELECT MaNV,YEAR(NgayVao),MONTH(NgayVao) FROM NhanVien",
        "",
        "Không dùng DATEDIFF(year,...) làm tuổi chính xác; bài chạy chỉ dùng YEAR/MONTH/GETDATE.",
        "NhanVien"
      ],
      [
        "LEN, LEFT, RIGHT, SUBSTRING",
        "LEN đếm ký tự trừ khoảng trắng cuối; LEFT/RIGHT lấy đầu/cuối, SUBSTRING lấy đoạn bắt đầu từ vị trí 1.",
        "SUBSTRING(HoTen,1,3); LEFT(HoTen,3); RIGHT(HoTen,2)",
        "SELECT HoTen,LEN(HoTen),SUBSTRING(HoTen,1,3) FROM NhanVien",
        "",
        "SQL Server đếm ký tự từ 1; sandbox dùng SUBSTRING, LEFT/RIGHT cần chạy SSMS.",
        "NhanVien"
      ],
      [
        "UPPER, LOWER, TRIM, REPLACE, CONCAT",
        "UPPER/LOWER đổi hoa thường, TRIM bỏ khoảng trắng hai đầu, REPLACE thay chuỗi, CONCAT nối và coi NULL là chuỗi rỗng trong SQL Server.",
        "UPPER(cột); TRIM(cột); REPLACE(cột,cũ,mới); CONCAT(a,b)",
        "SELECT HoTen,REPLACE(HoTen,N' ',N'-') FROM NhanVien",
        "",
        "Sandbox không bảo đảm chuyển hoa thường Unicode giống collation SQL Server; thực hành REPLACE/TRIM.",
        "NhanVien"
      ]
    ],
    "qs": [
      {
        "t": "Lấy MaNV và năm vào làm.",
        "a": "SELECT MaNV,YEAR(NgayVao) FROM NhanVien",
        "m": "",
        "o": false,
        "h": [
          "YEAR/MONTH/DAY lấy thành phần ngày, GETDATE lấy ngày giờ hiện tại. DATEADD cộng đơn vị thời gian; DATEDIFF đếm số ranh giới đơn vị đi qua, không nhất thiết là thời lượng tròn.",
          "Cú pháp: DATEADD(day,7,NgayVao); DATEDIFF(day,NgayVao,GETDATE())"
        ]
      },
      {
        "t": "Lấy MaNV vào tháng 9 bất kỳ năm nào.",
        "a": "SELECT MaNV FROM NhanVien WHERE MONTH(NgayVao)=9",
        "m": "",
        "o": false,
        "h": [
          "YEAR/MONTH/DAY lấy thành phần ngày, GETDATE lấy ngày giờ hiện tại. DATEADD cộng đơn vị thời gian; DATEDIFF đếm số ranh giới đơn vị đi qua, không nhất thiết là thời lượng tròn.",
          "Cú pháp: DATEADD(day,7,NgayVao); DATEDIFF(day,NgayVao,GETDATE())"
        ]
      },
      {
        "t": "Lấy MaNV và độ dài họ tên.",
        "a": "SELECT MaNV,LEN(HoTen) FROM NhanVien",
        "m": "",
        "o": false,
        "h": [
          "LEN đếm ký tự trừ khoảng trắng cuối; LEFT/RIGHT lấy đầu/cuối, SUBSTRING lấy đoạn bắt đầu từ vị trí 1.",
          "Cú pháp: SUBSTRING(HoTen,1,3); LEFT(HoTen,3); RIGHT(HoTen,2)"
        ]
      },
      {
        "t": "Lấy MaNV và 3 ký tự đầu họ tên bằng SUBSTRING.",
        "a": "SELECT MaNV,SUBSTRING(HoTen,1,3) FROM NhanVien",
        "m": "",
        "o": false,
        "h": [
          "LEN đếm ký tự trừ khoảng trắng cuối; LEFT/RIGHT lấy đầu/cuối, SUBSTRING lấy đoạn bắt đầu từ vị trí 1.",
          "Cú pháp: SUBSTRING(HoTen,1,3); LEFT(HoTen,3); RIGHT(HoTen,2)"
        ]
      },
      {
        "t": "Lấy MaNV và họ tên thay khoảng trắng bằng dấu gạch dưới.",
        "a": "SELECT MaNV,REPLACE(HoTen,N' ',N'_') FROM NhanVien",
        "m": "",
        "o": false,
        "h": [
          "UPPER/LOWER đổi hoa thường, TRIM bỏ khoảng trắng hai đầu, REPLACE thay chuỗi, CONCAT nối và coi NULL là chuỗi rỗng trong SQL Server.",
          "Cú pháp: UPPER(cột); TRIM(cột); REPLACE(cột,cũ,mới); CONCAT(a,b)"
        ]
      },
      {
        "t": "Lấy MaNV và họ tên đã TRIM.",
        "a": "SELECT MaNV,TRIM(HoTen) FROM NhanVien",
        "m": "",
        "o": false,
        "h": [
          "UPPER/LOWER đổi hoa thường, TRIM bỏ khoảng trắng hai đầu, REPLACE thay chuỗi, CONCAT nối và coi NULL là chuỗi rỗng trong SQL Server.",
          "Cú pháp: UPPER(cột); TRIM(cột); REPLACE(cột,cũ,mới); CONCAT(a,b)"
        ]
      }
    ]
  },
  {
    "name": "Chuyển kiểu, DDL, phép tập hợp và phân tích đề",
    "ts": [
      [
        "CAST, CONVERT, ROUND",
        "CAST chuyển kiểu theo cú pháp chuẩn; CONVERT hỗ trợ style định dạng SQL Server; ROUND làm tròn số đến vị trí chỉ định. TRY_CAST/TRY_CONVERT trả NULL khi một số chuyển đổi thất bại.",
        "CAST(x AS DECIMAL(10,2)); CONVERT(VARCHAR(10),NgayVao,23); ROUND(x,2)",
        "SELECT MaNV,ROUND(Luong/1000000.0,1) FROM NhanVien",
        "",
        "Phép chia số nguyên mất phần thập phân. CONVERT/style và lỗi chuyển kiểu cần chạy SSMS.",
        "NhanVien"
      ],
      [
        "ALTER, DROP, TRUNCATE",
        "ALTER TABLE đổi cấu trúc; DROP TABLE bỏ cả bảng; TRUNCATE TABLE xóa toàn bộ dòng, giữ cấu trúc, không có WHERE và có hạn chế FK. DELETE lọc dòng bằng WHERE. Trong SSMS, TRUNCATE có thể rollback trong transaction.",
        "ALTER TABLE T ADD Cot INT; DROP TABLE T; TRUNCATE TABLE T",
        "CREATE TABLE Demo(Ma INT); INSERT INTO Demo VALUES(1); ALTER TABLE Demo ADD Ten NVARCHAR(30); SELECT * FROM Demo",
        "",
        "Không chạy DDL trên bảng thật nếu chưa xác định phạm vi. SQLite không hỗ trợ TRUNCATE; dùng DELETE chỉ để mô phỏng kết quả dòng, không tương đương toàn bộ hành vi.",
        "Demo"
      ],
      [
        "UNION, INTERSECT, EXCEPT; thứ tự SQL và phân tích đề",
        "UNION loại trùng, UNION ALL giữ trùng, INTERSECT lấy giao, EXCEPT lấy phần bên trái không có ở phải. Cùng số cột và kiểu tương thích. Thứ tự logic chính: FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → TOP. Phân tích đề: xác định một dòng đại diện gì, cột, nguồn, cách nối, lọc dòng/nhóm, trùng/NULL, thứ tự và biên.",
        "SELECT cột FROM A UNION | INTERSECT | EXCEPT SELECT cột FROM B",
        "SELECT MaNV FROM NhanVien EXCEPT SELECT MaNV FROM PhanCong",
        "",
        "EXCEPT không đối xứng; ORDER BY đặt cuối toàn bộ phép tập. Đọc yêu cầu giữ phòng trống trước khi chọn JOIN.",
        "NhanVien"
      ]
    ],
    "qs": [
      {
        "t": "Lấy MaNV, lương triệu làm tròn 2 chữ số.",
        "a": "SELECT MaNV,ROUND(Luong/1000000.0,2) FROM NhanVien",
        "m": "",
        "o": false,
        "h": [
          "CAST chuyển kiểu theo cú pháp chuẩn; CONVERT hỗ trợ style định dạng SQL Server; ROUND làm tròn số đến vị trí chỉ định. TRY_CAST/TRY_CONVERT trả NULL khi một số chuyển đổi thất bại.",
          "Cú pháp: CAST(x AS DECIMAL(10,2)); CONVERT(VARCHAR(10),NgayVao,23); ROUND(x,2)"
        ]
      },
      {
        "t": "Lấy MaDA, ngân sách triệu dạng số nguyên bằng CAST.",
        "a": "SELECT MaDA,CAST(NganSach/1000000 AS INT) FROM DuAn",
        "m": "",
        "o": false,
        "h": [
          "CAST chuyển kiểu theo cú pháp chuẩn; CONVERT hỗ trợ style định dạng SQL Server; ROUND làm tròn số đến vị trí chỉ định. TRY_CAST/TRY_CONVERT trả NULL khi một số chuyển đổi thất bại.",
          "Cú pháp: CAST(x AS DECIMAL(10,2)); CONVERT(VARCHAR(10),NgayVao,23); ROUND(x,2)"
        ]
      },
      {
        "t": "Tạo bảng Demo(Ma INT), thêm cột Diem INT, chèn (1,10), SELECT Ma,Diem FROM Demo.",
        "a": "CREATE TABLE Demo(Ma INT); ALTER TABLE Demo ADD Diem INT; INSERT INTO Demo VALUES(1,10); SELECT Ma,Diem FROM Demo",
        "m": "lab",
        "o": false,
        "h": [
          "ALTER TABLE đổi cấu trúc; DROP TABLE bỏ cả bảng; TRUNCATE TABLE xóa toàn bộ dòng, giữ cấu trúc, không có WHERE và có hạn chế FK. DELETE lọc dòng bằng WHERE. Trong SSMS, TRUNCATE có thể rollback trong transaction.",
          "Cú pháp: ALTER TABLE T ADD Cot INT; DROP TABLE T; TRUNCATE TABLE T"
        ]
      },
      {
        "t": "Tạo bảng Demo(Ma INT), chèn 1,2 rồi DELETE toàn bộ và SELECT COUNT(*) FROM Demo.",
        "a": "CREATE TABLE Demo(Ma INT); INSERT INTO Demo VALUES(1),(2); DELETE FROM Demo; SELECT COUNT(*) FROM Demo",
        "m": "lab",
        "o": false,
        "h": [
          "ALTER TABLE đổi cấu trúc; DROP TABLE bỏ cả bảng; TRUNCATE TABLE xóa toàn bộ dòng, giữ cấu trúc, không có WHERE và có hạn chế FK. DELETE lọc dòng bằng WHERE. Trong SSMS, TRUNCATE có thể rollback trong transaction.",
          "Cú pháp: ALTER TABLE T ADD Cot INT; DROP TABLE T; TRUNCATE TABLE T"
        ]
      },
      {
        "t": "Lấy mã nhân viên thuộc bảng nhân viên và có phân công bằng INTERSECT.",
        "a": "SELECT MaNV FROM NhanVien INTERSECT SELECT MaNV FROM PhanCong",
        "m": "",
        "o": false,
        "h": [
          "UNION loại trùng, UNION ALL giữ trùng, INTERSECT lấy giao, EXCEPT lấy phần bên trái không có ở phải. Cùng số cột và kiểu tương thích. Thứ tự logic chính: FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → TOP. Phân tích đề: xác định một dòng đại diện gì, cột, nguồn, cách nối, lọc dòng/nhóm, trùng/NULL, thứ tự và biên.",
          "Cú pháp: SELECT cột FROM A UNION | INTERSECT | EXCEPT SELECT cột FROM B"
        ]
      },
      {
        "t": "Lấy mọi phòng, số người lương >=18 triệu (kể cả 0); trả MaPB và số lượng, mã tăng.",
        "a": "SELECT p.MaPB,COUNT(n.MaNV) FROM PhongBan p LEFT JOIN NhanVien n ON p.MaPB=n.MaPB AND n.Luong>=18000000 GROUP BY p.MaPB ORDER BY p.MaPB",
        "m": "",
        "o": true,
        "h": [
          "UNION loại trùng, UNION ALL giữ trùng, INTERSECT lấy giao, EXCEPT lấy phần bên trái không có ở phải. Cùng số cột và kiểu tương thích. Thứ tự logic chính: FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → TOP. Phân tích đề: xác định một dòng đại diện gì, cột, nguồn, cách nối, lọc dòng/nhóm, trùng/NULL, thứ tự và biên.",
          "Cú pháp: SELECT cột FROM A UNION | INTERSECT | EXCEPT SELECT cột FROM B"
        ]
      }
    ]
  }
];
