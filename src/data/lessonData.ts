// lessonData: Chuyên đề học tập Toán 10 (KNTT) - Chuyên đề 3, Bài 5. Elip (tr.39-46)
// Chép toàn bộ nội dung file này vào src/data/lessonData.ts
export type Text = { vi: string; en: string };
const r = String.raw;
const L = (vi: string, en: string): Text => ({ vi, en });
const M = (s: string): Text => ({ vi: s, en: s });

export const meta = {
  title: L("Bài 5. Elip", "Lesson 5. The Ellipse"),
  topic: L("Chuyên đề 3. Ba đường conic và ứng dụng", "Topic 3. The three conic sections and their applications"),
  pages: "39-46",
  goals: [
    L("Xác định các yếu tố đặc trưng của elip khi biết phương trình chính tắc.", "Identify the key features of an ellipse from its standard equation."),
    L("Giải quyết một số vấn đề thực tiễn gắn với elip.", "Solve real-life problems involving ellipses."),
  ],
};

export type Block = {
  kind: "intro" | "activity" | "knowledge" | "example" | "practice" | "application" | "note" | "exercise" | "fact";
  id: string; page: number; label: Text; content: Text; hint?: Text; solution?: Text; figure?: string;
};

export const textbook: { id: string; title: Text; blocks: Block[] }[] = [
  { id: "s0", title: L("Mở đầu", "Opening problem"), blocks: [
    { kind: "intro", id: "md", page: 39, figure: "solar", label: L("Tình huống", "Situation"),
      content: L(r`Mỗi hành tinh trong hệ Mặt Trời chuyển động theo quỹ đạo elip nhận tâm Mặt Trời là một tiêu điểm. Khoảng cách lớn nhất và nhỏ nhất từ Trái Đất đến tâm Mặt Trời khoảng $152\cdot10^6$ km và $147\cdot10^6$ km. Liệu có lập được phương trình chính tắc của quỹ đạo Trái Đất?`,
        r`Each planet moves on an elliptical orbit with the centre of the Sun at one focus. The greatest and least distances from the Earth to the Sun are about $152\cdot10^6$ km and $147\cdot10^6$ km. Can we find the standard equation of the Earth's orbit?`),
      hint: L("Xem Vận dụng 1.", "See Application 1.") },
  ]},
  { id: "s1", title: L("1. Hình dạng của elip", "1. The shape of an ellipse"), blocks: [
    { kind: "activity", id: "hd1", page: 40, figure: "rectangle", label: L("HĐ1", "Activity 1"),
      content: L(r`Cho elip $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$. a) Tìm giao điểm của elip với các trục toạ độ. b) Vì sao nếu $M(x_0;y_0)$ thuộc elip thì $(x_0;-y_0)$, $(-x_0;y_0)$, $(-x_0;-y_0)$ cũng thuộc elip? c) Với $M(x_0;y_0)$ thuộc elip, so sánh $OM^2$ với $a^2$, $b^2$.`,
        r`Given the ellipse $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$: a) find where it meets the axes; b) explain why, if $M(x_0;y_0)$ lies on it, so do $(x_0;-y_0)$, $(-x_0;y_0)$, $(-x_0;-y_0)$; c) for $M$ on the ellipse, compare $OM^2$ with $a^2$ and $b^2$.`),
      solution: L(r`a) $(\pm a;0)$, $(0;\pm b)$. b) Phương trình chỉ chứa $x^2$, $y^2$ nên đổi dấu toạ độ vẫn thoả mãn. c) Vì $a>b$ nên $\dfrac{x_0^2+y_0^2}{a^2}\le\dfrac{x_0^2}{a^2}+\dfrac{y_0^2}{b^2}=1\le\dfrac{x_0^2+y_0^2}{b^2}$, suy ra $b^2\le OM^2\le a^2$.`,
        r`a) $(\pm a;0)$, $(0;\pm b)$. b) The equation contains only $x^2$ and $y^2$, so changing signs keeps it true. c) Since $a>b$, $\dfrac{x_0^2+y_0^2}{a^2}\le\dfrac{x_0^2}{a^2}+\dfrac{y_0^2}{b^2}=1\le\dfrac{x_0^2+y_0^2}{b^2}$, so $b^2\le OM^2\le a^2$.`) },
    { kind: "knowledge", id: "kt1", page: 40, figure: "rectangle", label: L("Kiến thức trọng tâm", "Key knowledge"),
      content: L(r`Elip $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ $(a>b>0)$ có hai trục đối xứng $Ox$, $Oy$ và tâm đối xứng $O$. Bốn đỉnh: $A_1(-a;0)$, $A_2(a;0)$, $B_1(0;-b)$, $B_2(0;b)$. Trục lớn $A_1A_2=2a$, trục nhỏ $B_1B_2=2b$. Với $M$ thuộc elip: $b\le OM\le a$. Hình chữ nhật cơ sở có các đỉnh $(\pm a;\pm b)$.`,
        r`The ellipse $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ $(a>b>0)$ has axes of symmetry $Ox$, $Oy$ and centre of symmetry $O$. Vertices: $A_1(-a;0)$, $A_2(a;0)$, $B_1(0;-b)$, $B_2(0;b)$. Major axis $2a$, minor axis $2b$. For $M$ on the ellipse: $b\le OM\le a$. The base rectangle has vertices $(\pm a;\pm b)$.`) },
    { kind: "example", id: "vd1", page: 40, label: L("Ví dụ 1", "Example 1"),
      content: L(r`Cho elip $\dfrac{x^2}{100}+\dfrac{y^2}{25}=1$. Tính độ dài các trục và toạ độ các đỉnh.`, r`For $\dfrac{x^2}{100}+\dfrac{y^2}{25}=1$, find the axis lengths and the vertices.`),
      solution: L(r`$a=10$, $b=5$: trục lớn $20$, trục nhỏ $10$. Đỉnh $(\pm10;0)$, $(0;\pm5)$.`, r`$a=10$, $b=5$: major axis $20$, minor axis $10$. Vertices $(\pm10;0)$, $(0;\pm5)$.`) },
    { kind: "practice", id: "lt1", page: 40, label: L("Luyện tập 1", "Practice 1"),
      content: L("Viết phương trình chính tắc của elip có độ dài trục lớn bằng 10 và tiêu cự bằng 6.", "Write the standard equation of the ellipse with major axis 10 and focal distance 6."),
      hint: L(r`$b^2=a^2-c^2$.`, r`$b^2=a^2-c^2$.`),
      solution: M(r`$a=5,\ c=3,\ b^2=16\Rightarrow\dfrac{x^2}{25}+\dfrac{y^2}{16}=1$`) },
    { kind: "example", id: "vd2", page: 40, figure: "rectangle", label: L("Ví dụ 2", "Example 2"),
      content: L("Chứng minh các điểm của elip khác đỉnh đều nằm trong hình chữ nhật cơ sở, còn bốn đỉnh là trung điểm các cạnh hình chữ nhật đó.", "Show that all non-vertex points of the ellipse lie inside the base rectangle, and the four vertices are the midpoints of its sides."),
      solution: L(r`Từ phương trình: $x_0^2\le a^2$, $y_0^2\le b^2$. Nếu $x_0^2=a^2$ thì $y_0=0$; nếu $y_0^2=b^2$ thì $x_0=0$. Vậy hoặc $-a<x_0<a$ và $-b<y_0<b$, hoặc $M$ là một trong bốn đỉnh.`,
        r`The equation gives $x_0^2\le a^2$, $y_0^2\le b^2$. If $x_0^2=a^2$ then $y_0=0$; if $y_0^2=b^2$ then $x_0=0$. So either $-a<x_0<a$ and $-b<y_0<b$, or $M$ is one of the four vertices.`) },
    { kind: "note", id: "cy1", page: 41, figure: "ratios", label: L("Chú ý", "Note"),
      content: L(r`$\dfrac{b}{a}$ càng gần $0$ thì elip càng "gầy"; càng gần $1$ thì elip càng "béo", gần đường tròn (H.3.4: $\frac14,\frac12,\frac45$).`, r`The closer $\dfrac{b}{a}$ is to $0$, the thinner the ellipse; the closer to $1$, the rounder it is (Fig. 3.4: $\frac14,\frac12,\frac45$).`) },
    { kind: "practice", id: "lt2", page: 41, figure: "compression", label: L("Luyện tập 2 (Phép co đường tròn)", "Practice 2 (Compressing a circle)"),
      content: L(r`Cho đường tròn $x^2+y^2=a^2$ và $0<k<1$. Với $M(x_0;y_0)$ trên đường tròn, $H(x_0;0)$ là hình chiếu của $M$ lên $Ox$, $N$ thuộc đoạn $MH$ sao cho $HN=kHM$. a) Tính toạ độ $N$. b) Chứng minh $N$ thuộc elip $\dfrac{x^2}{a^2}+\dfrac{y^2}{(ka)^2}=1$.`,
        r`Given the circle $x^2+y^2=a^2$ and $0<k<1$. For $M(x_0;y_0)$ on it, $H(x_0;0)$ is the projection of $M$ on $Ox$, and $N$ on segment $MH$ satisfies $HN=kHM$. a) Find $N$. b) Show that $N$ moves on $\dfrac{x^2}{a^2}+\dfrac{y^2}{(ka)^2}=1$.`),
      solution: L(r`a) $N(x_0;ky_0)$. b) $\dfrac{x_0^2}{a^2}+\dfrac{(ky_0)^2}{(ka)^2}=\dfrac{x_0^2+y_0^2}{a^2}=1$.`, r`a) $N(x_0;ky_0)$. b) $\dfrac{x_0^2}{a^2}+\dfrac{(ky_0)^2}{(ka)^2}=\dfrac{x_0^2+y_0^2}{a^2}=1$.`) },
    { kind: "note", id: "cy2", page: 42, figure: "compression", label: L("Chú ý", "Note"),
      content: L(r`Phép co về trục hoành hệ số $k$ biến đường tròn $x^2+y^2=a^2$ thành elip $\dfrac{x^2}{a^2}+\dfrac{y^2}{(ka)^2}=1$.`, r`A compression towards the $x$-axis with factor $k$ maps the circle $x^2+y^2=a^2$ to the ellipse $\dfrac{x^2}{a^2}+\dfrac{y^2}{(ka)^2}=1$.`) },
  ]},
  { id: "s2", title: L("2. Bán kính qua tiêu, tâm sai và đường chuẩn", "2. Focal radii, eccentricity and directrices"), blocks: [
    { kind: "activity", id: "hd2", page: 42, label: L("HĐ2", "Activity 2"),
      content: L(r`Elip có tiêu điểm $F_1(-c;0)$, $F_2(c;0)$, trục lớn $2a$, điểm $M(x;y)$. a) Tính $MF_1^2-MF_2^2$. b) Khi $M$ thuộc elip, tính $MF_1-MF_2$, $MF_1$, $MF_2$.`, r`An ellipse has foci $F_1(-c;0)$, $F_2(c;0)$ and major axis $2a$; $M(x;y)$ is a point. a) Find $MF_1^2-MF_2^2$. b) For $M$ on the ellipse, find $MF_1-MF_2$, $MF_1$, $MF_2$.`),
      solution: M(r`a) $(x+c)^2-(x-c)^2=4cx$. b) $MF_1-MF_2=\dfrac{4cx}{2a}=\dfrac{2c}{a}x$; $MF_1=a+\dfrac{c}{a}x$; $MF_2=a-\dfrac{c}{a}x$.`) },
    { kind: "knowledge", id: "kt2", page: 42, label: L("Bán kính qua tiêu", "Focal radii"),
      content: L(r`Với $c=\sqrt{a^2-b^2}$ và $M(x;y)$ thuộc elip: $MF_1=a+\dfrac{c}{a}x$, $MF_2=a-\dfrac{c}{a}x$. Các đoạn $MF_1$, $MF_2$ gọi là bán kính qua tiêu.`, r`With $c=\sqrt{a^2-b^2}$ and $M(x;y)$ on the ellipse: $MF_1=a+\dfrac{c}{a}x$, $MF_2=a-\dfrac{c}{a}x$. The segments $MF_1$, $MF_2$ are the focal radii.`) },
    { kind: "example", id: "vd3", page: 42, label: L("Ví dụ 3", "Example 3"),
      content: L(r`Tìm các điểm trên elip để khoảng cách đến tiêu điểm $F_1$ nhỏ nhất, lớn nhất.`, r`Find the points of the ellipse nearest to and farthest from the focus $F_1$.`),
      solution: L(r`Vì $-a\le x_0\le a$ nên $a-c\le MF_1\le a+c$. Nhỏ nhất khi $M\equiv A_1(-a;0)$, lớn nhất khi $M\equiv A_2(a;0)$.`, r`Since $-a\le x_0\le a$, $a-c\le MF_1\le a+c$. Minimum at $A_1(-a;0)$, maximum at $A_2(a;0)$.`) },
    { kind: "note", id: "cy3", page: 42, label: L("Chú ý", "Note"),
      content: L(r`$MF_2$ nhỏ nhất tại $A_2$, lớn nhất tại $A_1$. Bán kính qua tiêu lớn nhất bằng $a+c$, nhỏ nhất bằng $a-c$.`, r`$MF_2$ is smallest at $A_2$ and largest at $A_1$. The largest focal radius is $a+c$, the smallest $a-c$.`) },
    { kind: "practice", id: "lt3", page: 42, label: L("Luyện tập 3", "Practice 3"),
      content: L(r`Cho elip $\dfrac{x^2}{36}+\dfrac{y^2}{20}=1$. Khoảng cách từ $M$ trên elip tới một tiêu điểm lớn nhất, nhỏ nhất bằng bao nhiêu?`, r`For $\dfrac{x^2}{36}+\dfrac{y^2}{20}=1$, find the greatest and least distance from $M$ on the ellipse to a focus.`),
      solution: M(r`$a=6,\ c=4$: $\max=a+c=10,\ \min=a-c=2$.`) },
    { kind: "application", id: "va1", page: 43, label: L("Vận dụng 1", "Application 1"),
      content: L(r`Lập phương trình chính tắc của quỹ đạo Trái Đất (1 đơn vị $=10^6$ km).`, r`Find the standard equation of the Earth's orbit (1 unit $=10^6$ km).`),
      hint: M(r`$a+c=152,\ a-c=147$`),
      solution: M(r`$a=149{.}5,\ c=2{.}5,\ b^2=(a-c)(a+c)=22344\Rightarrow\dfrac{x^2}{22350{.}25}+\dfrac{y^2}{22344}=1$`) },
    { kind: "activity", id: "hd3", page: 43, figure: "directrix", label: L("HĐ3", "Activity 3"),
      content: L(r`Xét $\Delta_1: x=-\dfrac{a^2}{c}$, $\Delta_2: x=\dfrac{a^2}{c}$. Với $M$ thuộc elip, tính $\dfrac{MF_1}{d(M,\Delta_1)}$, $\dfrac{MF_2}{d(M,\Delta_2)}$.`, r`Let $\Delta_1: x=-\dfrac{a^2}{c}$, $\Delta_2: x=\dfrac{a^2}{c}$. For $M$ on the ellipse, find $\dfrac{MF_1}{d(M,\Delta_1)}$ and $\dfrac{MF_2}{d(M,\Delta_2)}$.`),
      solution: M(r`$d(M,\Delta_1)=\dfrac{a^2+cx}{c},\ MF_1=\dfrac{a^2+cx}{a}\Rightarrow\dfrac{MF_1}{d(M,\Delta_1)}=\dfrac{c}{a}$; $\dfrac{MF_2}{d(M,\Delta_2)}=\dfrac{c}{a}$.`) },
    { kind: "knowledge", id: "kt3", page: 43, figure: "directrix", label: L("Tâm sai và đường chuẩn", "Eccentricity and directrices"),
      content: L(r`Với mọi $M$ thuộc elip: $\dfrac{MF_1}{d(M,\Delta_1)}=\dfrac{MF_2}{d(M,\Delta_2)}=e$. Trong đó $e=\dfrac{c}{a}$ là tâm sai; $\Delta_1: x=-\dfrac{a}{e}$, $\Delta_2: x=\dfrac{a}{e}$ là các đường chuẩn ứng với $F_1$, $F_2$. Luôn có $0<e<1$; $MF_1=a+ex$, $MF_2=a-ex$.`, r`For every $M$ on the ellipse: $\dfrac{MF_1}{d(M,\Delta_1)}=\dfrac{MF_2}{d(M,\Delta_2)}=e$. Here $e=\dfrac{c}{a}$ is the eccentricity; $\Delta_1: x=-\dfrac{a}{e}$, $\Delta_2: x=\dfrac{a}{e}$ are the directrices for $F_1$, $F_2$. Always $0<e<1$; $MF_1=a+ex$, $MF_2=a-ex$.`) },
    { kind: "example", id: "vd4", page: 43, label: L("Ví dụ 4", "Example 4"),
      content: L(r`Cho elip $\dfrac{x^2}{64}+\dfrac{y^2}{39}=1$. Tìm tâm sai, tiêu điểm, đường chuẩn.`, r`For $\dfrac{x^2}{64}+\dfrac{y^2}{39}=1$, find the eccentricity, foci and directrices.`),
      solution: M(r`$a=8,\ c=5$; $F_1(-5;0),\ F_2(5;0)$; $e=\dfrac58$; $\Delta_1: x=-\dfrac{64}{5}$, $\Delta_2: x=\dfrac{64}{5}$.`) },
    { kind: "practice", id: "lt4", page: 44, label: L("Luyện tập 4", "Practice 4"),
      content: L(r`Cho elip $\dfrac{x^2}{36}+\dfrac{y^2}{25}=1$. Tìm tâm sai, đường chuẩn; tính bán kính qua tiêu của $M$ có hoành độ $-2$.`, r`For $\dfrac{x^2}{36}+\dfrac{y^2}{25}=1$, find the eccentricity and directrices, and the focal radii of $M$ with $x=-2$.`),
      solution: M(r`$e=\dfrac{\sqrt{11}}{6}$; $x=\pm\dfrac{36}{\sqrt{11}}$; $MF_1=6-\dfrac{\sqrt{11}}{3}$, $MF_2=6+\dfrac{\sqrt{11}}{3}$.`) },
    { kind: "note", id: "nx", page: 44, figure: "eccentricity", label: L("Nhận xét", "Remark"),
      content: L(r`$e=\sqrt{1-\left(\dfrac{b}{a}\right)^2}$. $e$ càng gần $0$, elip càng "béo"; $e$ càng gần $1$, elip càng "dẹt" (H.3.7: $e=0{,}1;\ 0{,}5;\ 0{,}68;\ 0{,}86$).`, r`$e=\sqrt{1-\left(\dfrac{b}{a}\right)^2}$. The closer $e$ is to $0$, the rounder the ellipse; the closer to $1$, the flatter (Fig. 3.7: $e=0.1;\ 0.5;\ 0.68;\ 0.86$).`) },
    { kind: "application", id: "va2", page: 44, label: L("Vận dụng 2", "Application 2"),
      content: L("Mặt Trăng chuyển động theo quỹ đạo elip nhận tâm Trái Đất là một tiêu điểm. Khoảng cách lớn nhất, nhỏ nhất đến tâm Trái Đất là 400 000 km và 363 000 km. Tìm tâm sai quỹ đạo.", "The Moon moves on an ellipse with the Earth's centre at one focus. The greatest and least distances are 400,000 km and 363,000 km. Find the eccentricity."),
      solution: M(r`$a=381500,\ c=18500\Rightarrow e=\dfrac{37}{763}\approx0{.}0485$`) },
  ]},
  { id: "s3", title: L("Bài tập", "Exercises"), blocks: [
    { kind: "exercise", id: "b31", page: 44, label: M("3.1"),
      content: L(r`Cho elip $\dfrac{x^2}{12}+\dfrac{y^2}{4}=1$. a) Xác định đỉnh, độ dài các trục. b) Tâm sai, đường chuẩn. c) Bán kính qua tiêu của $M$ có hoành độ $-3$.`, r`For $\dfrac{x^2}{12}+\dfrac{y^2}{4}=1$: a) vertices and axis lengths; b) eccentricity and directrices; c) focal radii of $M$ with $x=-3$.`),
      solution: M(r`a) $(\pm2\sqrt3;0),(0;\pm2)$; $4\sqrt3$, $4$. b) $e=\dfrac{\sqrt6}{3}$; $x=\pm3\sqrt2$. c) $MF_1=2\sqrt3-\sqrt6$, $MF_2=2\sqrt3+\sqrt6$.`) },
    { kind: "exercise", id: "b32", page: 44, label: M("3.2"),
      content: L(r`Viết phương trình chính tắc: a) trục lớn 8, tiêu cự 6; b) trục lớn 8, tâm sai $\dfrac{\sqrt3}{2}$.`, r`Write the standard equation: a) major axis 8, focal distance 6; b) major axis 8, eccentricity $\dfrac{\sqrt3}{2}$.`),
      solution: M(r`a) $\dfrac{x^2}{16}+\dfrac{y^2}{7}=1$. b) $c=2\sqrt3$: $\dfrac{x^2}{16}+\dfrac{y^2}{4}=1$.`) },
    { kind: "exercise", id: "b33", page: 44, label: M("3.3"),
      content: L(r`Cho elip $\dfrac{x^2}{9}+\dfrac{y^2}{5}=1$. a) Qua một tiêu điểm vẽ đường thẳng vuông góc $Ox$, cắt elip tại $A$, $B$. Tính $AB$. b) Tìm $M$ trên elip sao cho $MF_1=2MF_2$.`, r`For $\dfrac{x^2}{9}+\dfrac{y^2}{5}=1$: a) the line through a focus perpendicular to $Ox$ meets the ellipse at $A$, $B$; find $AB$. b) Find $M$ with $MF_1=2MF_2$.`),
      solution: M(r`a) $x=\pm2\Rightarrow y=\pm\dfrac53$, $AB=\dfrac{10}{3}$. b) $MF_1=4=3+\dfrac23x\Rightarrow x=\dfrac32$; $M\left(\dfrac32;\pm\dfrac{\sqrt{15}}{2}\right)$.`) },
    { kind: "exercise", id: "b34", page: 45, figure: "auxiliary", label: M("3.4"),
      content: L(r`Đường tròn phụ của elip có đường kính là trục nhỏ. Tìm phương trình đường tròn phụ của $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ và chứng minh nếu $M(x_0;y_0)$ thuộc elip thì $N\left(\dfrac{b}{a}x_0;y_0\right)$ thuộc đường tròn phụ.`, r`The auxiliary (minor) circle has the minor axis as diameter. Find its equation for $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ and show that if $M(x_0;y_0)$ is on the ellipse then $N\left(\dfrac{b}{a}x_0;y_0\right)$ is on this circle.`),
      solution: M(r`$x^2+y^2=b^2$; $\dfrac{b^2}{a^2}x_0^2+y_0^2=b^2\left(\dfrac{x_0^2}{a^2}+\dfrac{y_0^2}{b^2}\right)=b^2$.`) },
    { kind: "exercise", id: "b35", page: 45, label: M("3.5"),
      content: L(r`Quỹ đạo sao Diêm Vương có tâm sai khoảng $0{,}244$, nửa trục lớn khoảng $590635\cdot10^6$ km (số in trong sách). Tìm khoảng cách gần nhất và xa nhất đến tâm Mặt Trời.`, r`Pluto's orbit has eccentricity about $0.244$ and semi-major axis about $590635\cdot10^6$ km (as printed in the book). Find the least and greatest distances to the Sun.`),
      solution: L(r`Gần nhất $a(1-e)$, xa nhất $a(1+e)$. Theo số in: $446520{,}06\cdot10^6$ km và $734749{,}94\cdot10^6$ km. Lưu ý: số liệu thực tế $a\approx5906{,}35\cdot10^6$ km, khi đó kết quả là $\approx4465{,}20\cdot10^6$ km và $\approx7347{,}50\cdot10^6$ km.`, r`Least $a(1-e)$, greatest $a(1+e)$. With the printed value: $446520.06\cdot10^6$ km and $734749.94\cdot10^6$ km. Note: the real value is $a\approx5906.35\cdot10^6$ km, giving $\approx4465.20\cdot10^6$ km and $\approx7347.50\cdot10^6$ km.`) },
    { kind: "exercise", id: "b36", page: 45, figure: "whisper", label: M("3.6"),
      content: L("Phòng thì thầm có trần vòm elip, hai tiêu điểm cao 1,6 m so với sàn và cách nhau 16 m; đỉnh vòm cao 7,6 m. Âm thanh thì thầm từ một tiêu điểm sau bao nhiêu giây đến tiêu điểm kia? Vận tốc âm 343,2 m/s, làm tròn 4 chữ số thập phân.", "A whispering room has an elliptical ceiling; the foci are 1.6 m above the floor and 16 m apart, and the top of the ceiling is 7.6 m high. How long does a whisper take to travel from one focus to the other via the ceiling? Speed of sound 343.2 m/s; round to 4 decimal places."),
      solution: M(r`$c=8,\ b=7{.}6-1{.}6=6,\ a=10$; $s=2a=20$ m; $t=\dfrac{20}{343{.}2}\approx0{.}0583$ s.`) },
    { kind: "fact", id: "ecb1", page: 45, label: L("Em có biết?", "Did you know?"),
      content: L("Nhờ tính chất quang học của elip, người ta thiết kế phòng thì thầm: âm thanh phát từ một tiêu điểm phản xạ và hội tụ về tiêu điểm kia. Ví dụ ở Bảo tàng Khoa học và Công nghiệp Chicago, hai người cách nhau khoảng 13 m vẫn thì thầm được với nhau.", "Whispering galleries use the reflection property of the ellipse: sound from one focus is reflected to the other. At the Museum of Science and Industry in Chicago, two people about 13 m apart can whisper to each other.") },
    { kind: "fact", id: "ecb2", page: 46, figure: "kepler", label: L("Các định luật Kepler", "Kepler's laws"),
      content: L(r`Quỹ đạo các hành tinh là elip nhận Mặt Trời làm một tiêu điểm, tâm sai nhỏ: Kim 0,007; Mộc 0,049; Thuỷ 0,205; Thổ 0,055; Hoả 0,094; Trái Đất 0,017; Hải Vương 0,011; Thiên Vương 0,046. Bán kính qua tiêu quét những diện tích bằng nhau trong những khoảng thời gian bằng nhau. Bình phương chu kì tỉ lệ với lập phương nửa trục lớn. Khoảng tám thập kỉ sau, Newton chỉ ra các định luật này suy được từ định luật chuyển động và vạn vật hấp dẫn.`, r`Planetary orbits are ellipses with the Sun at one focus and small eccentricities: Venus 0.007; Jupiter 0.049; Mercury 0.205; Saturn 0.055; Mars 0.094; Earth 0.017; Neptune 0.011; Uranus 0.046. The focal radius sweeps equal areas in equal times. The square of the period is proportional to the cube of the semi-major axis. About eight decades later, Newton showed these follow from his laws of motion and gravitation.`) },
  ]},
];

export const formulas: { name: Text; tex: string; note?: Text }[] = [
  { name: L("Phương trình chính tắc", "Standard equation"), tex: r`\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1\ (a>b>0)` },
  { name: L("Nửa tiêu cự", "Half focal distance"), tex: r`c=\sqrt{a^2-b^2}` },
  { name: L("Tiêu điểm, tiêu cự", "Foci, focal distance"), tex: r`F_1(-c;0),\ F_2(c;0),\ F_1F_2=2c` },
  { name: L("Định nghĩa", "Definition"), tex: r`MF_1+MF_2=2a` },
  { name: L("Đỉnh", "Vertices"), tex: r`(\pm a;0),\ (0;\pm b)` },
  { name: L("Trục lớn, trục nhỏ", "Major, minor axes"), tex: r`2a,\ 2b` },
  { name: L("Đỉnh hình chữ nhật cơ sở", "Base rectangle corners"), tex: r`(\pm a;\pm b)` },
  { name: L("Khoảng cách đến tâm", "Distance to centre"), tex: r`b\le OM\le a` },
  { name: L("Bán kính qua tiêu", "Focal radii"), tex: r`MF_1=a+ex,\ MF_2=a-ex` },
  { name: L("Cực trị bán kính qua tiêu", "Extreme focal radii"), tex: r`a-c\le MF\le a+c` },
  { name: L("Tâm sai", "Eccentricity"), tex: r`e=\dfrac{c}{a}=\sqrt{1-\dfrac{b^2}{a^2}},\ 0<e<1` },
  { name: L("Đường chuẩn", "Directrices"), tex: r`x=\pm\dfrac{a}{e}=\pm\dfrac{a^2}{c}` },
  { name: L("Phép co đường tròn", "Compressed circle"), tex: r`x^2+y^2=a^2\to\dfrac{x^2}{a^2}+\dfrac{y^2}{(ka)^2}=1` },
];

// term, ipa, pos, meaning, definition, example
export const glossary = [
  ["ellipse", "/ɪˈlɪps/", "noun", "elip", "A closed curve where the sum of distances to two fixed points is constant.", "The orbit of the Earth is an ellipse."],
  ["focus (plural: foci)", "/ˈfəʊkəs/ (/ˈfəʊsaɪ/)", "noun", "tiêu điểm", "One of the two fixed points of an ellipse.", "The Sun is at one focus."],
  ["vertex (plural: vertices)", "/ˈvɜːteks/ (/ˈvɜːtɪsiːz/)", "noun", "đỉnh", "A point where the ellipse meets an axis of symmetry.", "This ellipse has four vertices."],
  ["major axis", "/ˌmeɪdʒər ˈæksɪs/", "noun", "trục lớn", "The longest segment across the ellipse.", "The length of the major axis is 2a."],
  ["minor axis", "/ˌmaɪnər ˈæksɪs/", "noun", "trục nhỏ", "The shortest segment through the centre.", "The length of the minor axis is 2b."],
  ["axis of symmetry", "/ˌæksɪs əv ˈsɪmətri/", "noun", "trục đối xứng", "A line that divides a shape into mirror halves.", "Ox is an axis of symmetry."],
  ["centre of symmetry", "/ˌsentər əv ˈsɪmətri/", "noun", "tâm đối xứng", "A point through which the shape maps onto itself.", "O is the centre of symmetry."],
  ["eccentricity", "/ˌeksenˈtrɪsəti/", "noun", "tâm sai", "The ratio c/a, showing how flat the ellipse is.", "The eccentricity is less than one."],
  ["directrix (plural: directrices)", "/dəˈrektrɪks/ (/dəˈrektrɪsiːz/)", "noun", "đường chuẩn", "A fixed line used to define a conic.", "Each focus has its own directrix."],
  ["focal radius", "/ˌfəʊkl ˈreɪdiəs/", "noun", "bán kính qua tiêu", "The segment from a point on the ellipse to a focus.", "Find the focal radius of point M."],
  ["focal distance", "/ˌfəʊkl ˈdɪstəns/", "noun", "tiêu cự", "The distance between the two foci.", "The focal distance is 2c."],
  ["base rectangle", "/ˌbeɪs ˈrektæŋɡl/", "noun", "hình chữ nhật cơ sở", "The rectangle with corners (±a; ±b).", "The ellipse fits inside its base rectangle."],
  ["standard equation", "/ˌstændəd ɪˈkweɪʒn/", "noun", "phương trình chính tắc", "The simplest equation of a curve centred at O.", "Write the standard equation."],
  ["orbit", "/ˈɔːbɪt/", "noun", "quỹ đạo", "The path of an object around another in space.", "The Moon's orbit is nearly circular."],
  ["conic section", "/ˌkɒnɪk ˈsekʃn/", "noun", "đường conic", "An ellipse, hyperbola or parabola.", "The ellipse is a conic section."],
].map(([term, ipa, pos, meaning, definition, example]) => ({ term, ipa, pos, meaning, definition, example }));

type Level = "NB" | "TH" | "VD";
const E = (a: number, b: number) => r`$\dfrac{x^2}{${"A"}}+\dfrac{y^2}{${"B"}}=1$`.replace("A", String(a)).replace("B", String(b));
const Q = (vi: string, en: string, f: string): Text => L(`${vi} ${f}`, `${en} ${f}`);

export const mcq = ([
  ["NB", Q("Độ dài trục lớn của elip", "The major axis length of", E(25, 9)), ["$5$", "$10$", "$6$", "$25$"], 1, r`$a=5,\ 2a=10$`],
  ["NB", Q("Đỉnh thuộc trục Oy của elip", "A vertex on the y-axis of", E(16, 4)), ["$(0;2)$", "$(0;4)$", "$(2;0)$", "$(4;0)$"], 0, r`$b=2$`],
  ["NB", Q("Một đỉnh của hình chữ nhật cơ sở của elip", "A corner of the base rectangle of", E(49, 25)), ["$(49;25)$", "$(5;7)$", "$(7;5)$", "$(7;0)$"], 2, r`$(\pm a;\pm b)=(\pm7;\pm5)$`],
  ["NB", L("Công thức tâm sai của elip là", "The eccentricity of an ellipse is"), [r`$\dfrac{a}{c}$`, r`$\dfrac{c}{a}$`, r`$\dfrac{b}{a}$`, r`$\dfrac{c}{b}$`], 1, r`$e=\dfrac ca$`],
  ["NB", L("Tâm sai e của elip thoả mãn", "The eccentricity e satisfies"), ["$e>1$", "$e=1$", "$0<e<1$", "$e<0$"], 2, r`$0<c<a$`],
  ["NB", L("Với M(x; y) thuộc elip, MF₁ bằng", "For M(x; y) on the ellipse, MF₁ equals"), [r`$a-\dfrac ca x$`, r`$a+\dfrac ca x$`, r`$c+\dfrac ac x$`, r`$a+\dfrac ac x$`], 1, r`$MF_1=a+ex$`],
  ["NB", L("Các đường chuẩn của elip là", "The directrices of the ellipse are"), [r`$x=\pm ae$`, r`$y=\pm\dfrac ae$`, r`$x=\pm\dfrac ae$`, r`$x=\pm\dfrac ea$`], 2, r`$x=\pm\dfrac ae$`],
  ["NB", L("Tâm đối xứng của elip chính tắc là", "The centre of symmetry of a standard ellipse is"), ["$F_1$", "$O$", "$A_1$", "$B_1$"], 1, "$O(0;0)$"],
  ["TH", Q("Tiêu điểm của elip", "The foci of", E(25, 16)), [r`$(\pm3;0)$`, r`$(0;\pm3)$`, r`$(\pm4;0)$`, r`$(\pm9;0)$`], 0, r`$c=\sqrt{25-16}=3$`],
  ["TH", Q("Tâm sai của elip", "The eccentricity of", E(100, 64)), [r`$\dfrac45$`, r`$\dfrac35$`, r`$\dfrac{16}{25}$`, r`$\dfrac34$`], 1, r`$c=6,\ a=10$`],
  ["TH", Q("Đường chuẩn của elip", "The directrices of", E(25, 9)), [r`$x=\pm\dfrac{25}{3}$`, r`$x=\pm\dfrac{16}{5}$`, r`$x=\pm\dfrac{25}{4}$`, r`$x=\pm4$`], 2, r`$\dfrac{a^2}{c}=\dfrac{25}{4}$`],
  ["TH", Q("M có hoành độ 2. Tính MF₁ với elip", "M has x = 2. Find MF₁ for", E(25, 16)), [r`$\dfrac{19}{5}$`, r`$\dfrac{31}{5}$`, r`$\dfrac{33}{5}$`, "$7$"], 1, r`$5+\dfrac35\cdot2=\dfrac{31}{5}$`],
  ["TH", L("Elip có trục lớn 12 và tâm sai 1/3 là", "The ellipse with major axis 12 and eccentricity 1/3 is"), [E(36, 32), E(36, 4), E(144, 128), E(36, 20)], 0, r`$a=6,\ c=2,\ b^2=32$`],
  ["TH", Q("Giá trị lớn nhất của bán kính qua tiêu của elip", "The greatest focal radius of", E(169, 144)), ["$8$", "$13$", "$18$", "$25$"], 2, r`$a+c=13+5=18$`],
  ["TH", L("Elip nào dẹt nhất?", "Which ellipse is the flattest?"), ["$e=0{,}1$", "$e=0{,}5$", "$e=0{,}68$", "$e=0{,}86$"], 3, r`$e\to1$`],
  ["TH", Q("Giá trị nhỏ nhất của OM với M thuộc elip", "The least value of OM for M on", E(36, 9)), ["$3$", "$6$", "$9$", r`$3\sqrt3$`], 0, r`$b\le OM\le a$`],
] as [Level, Text, string[], number, string][]).map(([level, question, options, answer, explain], i) => ({ id: "mc" + (i + 1), level, question, options, answer, explain: M(explain) }));

type St = [Text, boolean, string];
const S = (vi: string, en: string, ok: boolean, why: string): St => [L(vi, en), ok, why];
export const trueFalse = ([
  ["TH", Q("Cho elip", "Given the ellipse", E(25, 9)), [
    S("Trục nhỏ dài 6.", "The minor axis is 6.", true, "$2b=6$"),
    S(r`$c=\sqrt{34}$.`, r`$c=\sqrt{34}$.`, false, "$c=4$"),
    S(r`$e=\dfrac45$.`, r`$e=\dfrac45$.`, true, r`$e=\dfrac ca$`),
    S(r`Đường chuẩn $x=\pm\dfrac{25}{4}$.`, r`Directrices $x=\pm\dfrac{25}{4}$.`, true, r`$\dfrac{a^2}{c}$`)]],
  ["TH", Q("Cho elip", "Given the ellipse", E(16, 12)), [
    S(r`$e=\dfrac12$.`, r`$e=\dfrac12$.`, true, "$a=4,\\ c=2$"),
    S("$F_2(4;0)$.", "$F_2(4;0)$.", false, "$F_2(2;0)$"),
    S("Nếu $x_M=2$ thì $MF_1=5$.", "If $x_M=2$ then $MF_1=5$.", true, "$4+1=5$"),
    S(r`Đường chuẩn $x=\pm4$.`, r`Directrices $x=\pm4$.`, false, r`$x=\pm8$`)]],
  ["TH", L("Xét elip chính tắc và điểm M(x₀; y₀) thuộc elip.", "Consider a standard ellipse and a point M(x₀; y₀) on it."), [
    S("Điểm $(-x_0;y_0)$ cũng thuộc elip.", "The point $(-x_0;y_0)$ is also on it.", true, "$(-x_0)^2=x_0^2$"),
    S("Có thể $OM>a$.", "It is possible that $OM>a$.", false, r`$OM\le a$`),
    S(r`$\dfrac ba$ càng gần 1 thì elip càng gần đường tròn.`, r`The closer $\dfrac ba$ is to 1, the rounder the ellipse.`, true, r`$a\approx b$`),
    S("$e$ càng gần 1 thì elip càng béo.", "The closer $e$ is to 1, the rounder the ellipse.", false, "$e\\to1$: $b/a\\to0$")]],
  ["VD", L("Vệ tinh bay theo quỹ đạo elip nhận tâm hành tinh là một tiêu điểm; khoảng cách xa nhất 9000 km, gần nhất 7000 km.", "A satellite orbits on an ellipse with the planet's centre at a focus; farthest distance 9000 km, nearest 7000 km."), [
    S("$a=8000$ km.", "$a=8000$ km.", true, "$(9000+7000)/2$"),
    S("$c=1000$ km.", "$c=1000$ km.", true, "$(9000-7000)/2$"),
    S(r`$e=\dfrac18$.`, r`$e=\dfrac18$.`, true, "$c/a$"),
    S("$b=7000$ km.", "$b=7000$ km.", false, r`$b=\sqrt{63}\cdot1000\approx7937$`)]],
  ["VD", L("Phòng thì thầm: vòm elip, hai tiêu điểm cách nhau 16 m, đỉnh vòm cao hơn đường nối tiêu điểm 6 m.", "Whispering room: elliptical ceiling, foci 16 m apart, top 6 m above the line of the foci."), [
    S("$c=8$ m.", "$c=8$ m.", true, "$2c=16$"),
    S("$" + r`\dfrac{x^2}{100}+\dfrac{y^2}{36}=1` + "$ là phương trình của elip.", "$" + r`\dfrac{x^2}{100}+\dfrac{y^2}{36}=1` + "$ is its equation.", true, "$a=10,\\ b=6$"),
    S("Âm thanh phản xạ qua vòm đi 20 m đến tiêu điểm kia.", "Sound reflected by the ceiling travels 20 m to the other focus.", true, "$2a=20$"),
    S("Với vận tốc 343,2 m/s, thời gian khoảng 0,0466 s.", "At 343.2 m/s it takes about 0.0466 s.", false, r`$20/343{.}2\approx0{.}0583$`)]],
  ["VD", Q("Đường thẳng qua F₂ vuông góc Ox cắt elip tại A, B. Elip:", "The line through F₂ perpendicular to Ox meets the ellipse at A, B. Ellipse:", E(9, 5)), [
    S("Đường thẳng đó là $x=2$.", "That line is $x=2$.", true, "$c=2$"),
    S(r`$AB=\dfrac{10}{3}$.`, r`$AB=\dfrac{10}{3}$.`, true, r`$2b^2/a$`),
    S(r`Diện tích tam giác $F_1AB$ bằng $\dfrac{20}{3}$.`, r`The area of triangle $F_1AB$ is $\dfrac{20}{3}$.`, true, r`$\frac12\cdot4\cdot\frac{10}{3}$`),
    S(r`Điểm có $MF_1=2MF_2$ có $x=-\dfrac32$.`, r`A point with $MF_1=2MF_2$ has $x=-\dfrac32$.`, false, r`$x=\dfrac32$`)]],
] as [Level, Text, St[]][]).map(([level, stem, st], i) => ({ id: "tf" + (i + 1), level, stem, statements: st.map(([text, answer, why]) => ({ text, answer, explain: M(why) })) }));

export const shortAnswer = ([
  ["TH", Q("Tiêu cự của elip", "The focal distance of", E(169, 25)), 24, "$c=12,\\ 2c=24$"],
  ["TH", Q("Khoảng cách nhỏ nhất từ điểm thuộc elip đến một tiêu điểm:", "Least distance from a point of the ellipse to a focus:", E(36, 20)), 2, "$a-c=6-4$"],
  ["TH", Q("Tâm sai (dạng thập phân) của elip", "Eccentricity (as a decimal) of", E(25, 21)), 0.4, "$c/a=2/5$"],
  ["TH", Q("M có hoành độ −4. Tính MF₁:", "M has x = −4. Find MF₁:", E(64, 39)), 5.5, r`$8+\dfrac58(-4)=5{.}5$`],
  ["TH", L("Elip có trục lớn 10, tiêu cự 8. Độ dài trục nhỏ?", "Major axis 10, focal distance 8. Minor axis length?"), 6, "$b=3$"],
  ["VD", L("Tâm sai quỹ đạo Mặt Trăng (xa nhất 400 000 km, gần nhất 363 000 km), làm tròn 3 chữ số thập phân.", "Eccentricity of the Moon's orbit (400,000 km and 363,000 km), to 3 decimal places."), 0.048, r`$37/763\approx0{.}048$`],
  ["VD", L("Phòng thì thầm có 2a = 20 m, vận tốc âm 343,2 m/s. Thời gian (s), 4 chữ số thập phân.", "Whispering room with 2a = 20 m, sound speed 343.2 m/s. Time (s), 4 decimal places."), 0.0583, r`$20/343{.}2$`],
  ["VD", Q("Dây qua tiêu điểm, vuông góc trục lớn, dài bao nhiêu? Elip:", "Length of the chord through a focus perpendicular to the major axis:", E(25, 16)), 6.4, "$2b^2/a$"],
  ["VD", L("Cổng nửa elip rộng 10 m, cao 3 m. Chiều cao (m) tại điểm cách tâm 3 m?", "A semi-elliptical arch is 10 m wide and 3 m high. Its height (m) 3 m from the centre?"), 2.4, r`$3\sqrt{1-9/25}=2{.}4$`],
  ["VD", L("Quỹ đạo Trái Đất: xa nhất 152, gần nhất 147 (triệu km). Tâm sai, làm tròn 4 chữ số thập phân.", "Earth's orbit: farthest 152, nearest 147 (million km). Eccentricity to 4 decimal places."), 0.0167, r`$2{.}5/149{.}5\approx0{.}0167$`],
] as [Level, Text, number, string][]).map(([level, question, answer, explain], i) => ({ id: "sa" + (i + 1), level, question, answer, explain: M(explain) }));
