import type { TopicContent } from '../../types/curriculum';

export const CH01A_TOPICS: TopicContent[] = [
  {
    id: 'ch1-t1',
    chapterId: 'ch1',
    number: '1.1',
    title: 'Fonksiyon Kavramı',
    shortSummary:
      'Tanım ve görüntü kümesi, cebirsel işlemler, artan/azalan, tek/çift, periyodik, bileşke ve ters fonksiyon.',
    pdfPages: 'Kitap s. 35–44',
    blocks: [
      { type: 'heading', text: '1. Fonksiyon Nedir? Kuralın Arkasındaki Sezgi' },
      {
        type: 'paragraph',
        text: 'Bir fonksiyonu, kendisine verdiğin her geçerli girdiye karşılık tek bir çıktı üreten güvenilir bir makine gibi düşünebilirsin. Girdi olarak bir reel sayı $x$ attığında makine aynı $x$ için bazen $3$, bazen $5$ veriyorsa bu artık bir fonksiyon değildir; çünkü deterministik (kesin) bir kural yoktur. Matematikte bu fikri küme diliyle ifade ederiz.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Fonksiyon, Tanım Kümesi, Değer ve Görüntü Kümesi',
        body: [
          '$A$ ve $B$ boş olmayan iki küme olsun. $A$ kümesinin her bir elemanını $B$ kümesinin bir ve yalnız bir elemanına eşleyen $f$ bağıntısına $A$ dan $B$ ye bir **fonksiyon** denir ve $f: A \\to B$ ile gösterilir.',
          '$A$ kümesine **tanım kümesi**, $B$ kümesine **değer kümesi** denir. $A$ daki elemanların aldığı tüm çıktıların oluşturduğu $f(A) = \\{f(x) : x \\in A\\} \\subseteq B$ kümesine ise **görüntü kümesi** adı verilir.',
          'Değer kümesindeki bir $F \\subseteq B$ alt kümesi için $f^{-1}(F) = \\{x \\in A : f(x) \\in F\\}$ kümesine $F$ nin **ters görüntüsü** denir; burada $f^{-1}$ henüz ters fonksiyonun var olduğunu değil, sadece $F$ ye giden girdileri ifade eder.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Kalkülüste çoğunlukla $A \\subseteq \\mathbb{R}$ ve $B = \\mathbb{R}$ olan reel değişkenli reel değerli fonksiyonlarla çalışırız. Eğer tanım kümesi ayrıca belirtilmemişse, ifadeyi reel sayı olarak anlamlı kılan en geniş $x$ kümesini alırız; buna **doğal tanım kümesi** denir. İki fonksiyonun eşit olması ($f = g$) ise yalnız formüllerinin aynı görünmesi demek değildir; hem tanım kümeleri aynı olmalı hem de her $x$ için $f(x) = g(x)$ sağlanmalıdır. Örneğin $f(x) = x + 1$ ile $g(x) = \\frac{x^2 - 1}{x - 1}$ eşit değildir; çünkü $g$ fonksiyonu $x = 1$ noktasında tanımsızdır.',
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Doğal Tanım Kümesi Bulmanın Üç Temel Kısıtı',
        body: [
          '**Payda:** $\\frac{P(x)}{Q(x)}$ biçimindeki ifadelerde $Q(x) \\neq 0$ olmalıdır; sıfıra bölme tanımsızdır.',
          '**Çift dereceli kök:** $\\sqrt[2n]{u(x)}$ reel sayı olacaksa kök içi negatif olamaz, yani $u(x) \\ge 0$ olmalıdır. Tek dereceli köklerde (örneğin $\\sqrt[3]{x}$) böyle bir kısıt yoktur.',
          '**Logaritma ve özel fonksiyonlar:** $\\log_a u(x)$ için $u(x) > 0$ gerekir (Bölüm 1.6); ileride ters trigonometrik fonksiyonların da kendi tanım kısıtları gelecektir.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Bir fonksiyonun $f(x) = 0$ denklemini sağlayan $x$ değerlerine fonksiyonun **sıfır yerleri** veya **kökleri** denir; geometrik olarak bunlar grafiğin $x$-eksenini kestiği noktalardır.',
      },
      { type: 'heading', text: '2. Düşey Doğru Testi: Grafik Ne Zaman Fonksiyondur?' },
      {
        type: 'paragraph',
        text: 'Düzlemdeki bir eğrinin $y = f(x)$ biçiminde bir fonksiyon grafiği olup olmadığını anlamanın yolu doğrudan tanımdan çıkar: her bir $x$ değerine en fazla bir $y$ değeri düşmelidir. Dolayısıyla $x$-eksenine dik çizilen hiçbir düşey doğru grafiği birden fazla noktada kesmemelidir. Buna **düşey doğru testi** denir. Örneğin $x^2 + y^2 = 1$ çemberinde $x = 0$ doğrusu grafiği $(0, 1)$ ve $(0, -1)$ olmak üzere iki noktada kestiği için çember tek bir $y = f(x)$ fonksiyonu değildir.',
      },
      { type: 'heading', text: '3. Fonksiyonlarda Cebirsel İşlemler' },
      {
        type: 'paragraph',
        text: 'Ortak girdi üzerinde iki makineyi birleştirip çıktılarını toplayabilir, çıkarabilir, çarpabilir veya bölebiliriz. Dikkat edilmesi gereken tek nokta, her iki makinenin de aynı anda çalışabilmesi için yeni tanım kümesinin kesişim $D_f \\cap D_g$ olmasıdır.',
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(f + g)(x) &= f(x) + g(x), & D_{f+g} &= D_f \cap D_g \\
(f - g)(x) &= f(x) - g(x), & D_{f-g} &= D_f \cap D_g \\
(f \cdot g)(x) &= f(x) \cdot g(x), & D_{f\cdot g} &= D_f \cap D_g \\
\left(\frac{f}{g}\right)(x) &= \frac{f(x)}{g(x)}, & D_{f/g} &= (D_f \cap D_g) \setminus \{x : g(x) = 0\} \\
(c \cdot f)(x) &= c \cdot f(x), & D_{cf} &= D_f \quad (c \in \mathbb{R})
\end{aligned}`,
        caption: 'İki fonksiyonun toplamı, farkı, çarpımı, bölümü ve sabit katı',
      },
      { type: 'heading', text: '4. Birebir, Örten ve Yatay Doğru Testi' },
      {
        type: 'paragraph',
        text: 'Bir fonksiyonun girdilerden çıktılara gidişi kadar, çıktılardan girdilere güvenle geri dönülüp dönülemeyeceği de kritiktir. İki farklı girdi aynı çıktıyı üretirse, elimizdeki çıktıya bakarak hangi girdiden geldiğimizi ayırt edemeyiz.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Birebir, Örten, İçine ve Bijektif Fonksiyon',
        body: [
          '**Birebir (injektif):** Her $x_1, x_2 \\in A$ için $x_1 \\neq x_2 \\implies f(x_1) \\neq f(x_2)$ (eşdeğer olarak $f(x_1) = f(x_2) \\implies x_1 = x_2$) ise $f$ birebirdir.',
          '**Örten (sürjektif):** $f(A) = B$, yani değer kümesinde boşta kalan eleman yoksa $f$ örtendir. Örten olmayan fonksiyona **içine** fonksiyon denir.',
          '**Birebir örten (bijektif):** Hem birebir hem örten olan fonksiyondur.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Geometrik açıdan birebirliği **yatay doğru testi** ile kontrol ederiz: $x$-eksenine paralel çizilen her yatay doğru $y = f(x)$ grafiğini en fazla bir noktada kesiyorsa fonksiyon birebirdir. Örneğin $f(x) = x^2$ tüm $\\mathbb{R}$ üzerinde birebir değildir, çünkü $y = 4$ doğrusu grafiği $(-2, 4)$ ve $(2, 4)$ noktalarında keser; oysa aynı kural $[0, \\infty)$ üzerine kısıtlandığında birebir olur.',
      },
      { type: 'heading', text: '5. Bileşke Fonksiyon: Zincirleme Çalışan Makineler' },
      {
        type: 'paragraph',
        text: 'Bir fonksiyonun çıktısını ikinci bir fonksiyonun girdisi olarak beslemeye **bileşke** denir. $(g \\circ f)(x) = g(f(x))$ yazımında işlem sırası sağdan sola okunur: önce $f$ uygulanır, ardından elde edilen sonuç $g$ ye verilir.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Bileşke Fonksiyon ve Tanım Kümesi',
        body: [
          '$f: A \\to B$ ve $g: B \\to C$ için $(g \\circ f): A \\to C$ fonksiyonu $(g \\circ f)(x) = g(f(x))$ şeklinde tanımlanır.',
          'Genel olarak $f(g(x))$ in tanımlı olması için $x$ in $D_g$ içinde olması yetmez; ayrıca ara çıktı olan $g(x)$ in de $D_f$ içinde bulunması gerekir.',
        ],
        latex: String.raw`D_{g \circ f} = \{x \in D_f : f(x) \in D_g\}`,
      },
      {
        type: 'paragraph',
        text: 'Günlük hayatta önce çorabını sonra ayakkabını giymekle önce ayakkabını sonra çorabını giymek aynı sonucu vermez. Matematikte de bileşke işlemi değişmeli değildir: genel olarak $g \\circ f \\neq f \\circ g$. Buna karşılık birleşme özelliği her zaman sağlanır: $(h \\circ g) \\circ f = h \\circ (g \\circ f)$. Ayrıca her elemanı kendisine götüren $I_A(x) = x$ fonksiyonuna **birim fonksiyon** denir ve $f \\circ I_A = I_B \\circ f = f$ eşitliğini sağlar.',
      },
      { type: 'heading', text: '6. Ters Fonksiyon ve Çorap-Ayakkabı Kuralı' },
      {
        type: 'paragraph',
        text: 'Bir fonksiyonun her çıktısını tam olarak geldiği tek girdiye geri eşleyen ters makinenin var olması için iki şart gerekir: çıktıya baktığımızda belirsizlik olmamalı (birebir) ve değer kümesindeki her çıktının bir kaynağı olmalı (örten).',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Ters Fonksiyonun Varlığı ve Temel Özellikleri',
        body: [
          '$f: A \\to B$ fonksiyonunun tersi $f^{-1}: B \\to A$ nın bir fonksiyon olması için gerek ve yeter şart $f$ nin birebir ve örten olmasıdır.',
          'Ters fonksiyon $f^{-1}(y) = x \\iff f(x) = y$ eşdeğerliği ile tanımlanır ve $(f^{-1} \\circ f)(x) = x$ (her $x \\in A$), $(f \\circ f^{-1})(y) = y$ (her $y \\in B$) eşitliklerini sağlar.',
          'Grafik olarak $(a, b)$ noktası $f$ üzerindeyse $(b, a)$ noktası $f^{-1}$ üzerindedir; bu yüzden $y = f(x)$ ile $y = f^{-1}(x)$ grafikleri $y = x$ doğrusuna göre simetriktir.',
        ],
      },
      {
        type: 'paragraph',
        text: 'İki terslenebilir fonksiyonun bileşkesinin tersi neden sırayı tersine çevirir, yani $(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$ olur? Çorap ($f$) ve ayakkabı ($g$) benzetmesiyle düşün: sabah önce $f$, sonra $g$ uyguladın; akşam eve gelince önce $g^{-1}$ (ayakkabıyı çıkar), sonra $f^{-1}$ (çorabı çıkar) uygularsın. Cebirsel doğrulaması da aynı netliktedir:',
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(f^{-1} \circ g^{-1}) \circ (g \circ f) &= f^{-1} \circ (g^{-1} \circ g) \circ f \\
&= f^{-1} \circ I_B \circ f = f^{-1} \circ f = I_A
\end{aligned}`,
        caption: 'Bileşkenin tersinde sıranın neden değiştiğinin cebirsel ispatı',
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Sık Yapılan Notasyon Hatası',
        body: [
          '$f^{-1}(x)$ ile $\\frac{1}{f(x)} = [f(x)]^{-1}$ aynı şey değildir. İlki bileşke işleminin tersi (girdi-çıktı değişimi), ikincisi ise çarpma işleminin tersidir (sayısal ters).',
        ],
      },
      { type: 'heading', text: '7. Artan, Azalan ve Monoton Fonksiyonlar' },
      {
        type: 'paragraph',
        text: 'Bir $I$ aralığında soldan sağa ilerlerken ($x_1 < x_2$) grafiğin yukarı tırmanıp tırmanmadığını veya aşağı inip inmediğini ölçen kavram **monotonluktur**.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Artan ve Azalan Fonksiyon',
        body: [
          'Her $x_1, x_2 \\in I$ için $x_1 < x_2$ olduğunda:',
          '$f(x_1) < f(x_2)$ sağlanıyorsa $f$, $I$ da **kesin artan** (artan); $f(x_1) \\le f(x_2)$ sağlanıyorsa **azalmayan** fonksiyondur.',
          '$f(x_1) > f(x_2)$ sağlanıyorsa $f$, $I$ da **kesin azalan** (azalan); $f(x_1) \\ge f(x_2)$ sağlanıyorsa **artmayan** fonksiyondur.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Bu kavram birebirlik ve ters fonksiyonla doğrudan bağlantılıdır: bir aralıkta kesin artan (veya kesin azalan) her fonksiyon o aralıkta mutlaka birebirdir, çünkü $x_1 < x_2$ iken $f(x_1)$ ile $f(x_2)$ eşit olamaz. Dahası, artan bir fonksiyonun tersi de artandır; azalan bir fonksiyonun tersi de azalandır. Bir aralıkta farklı alt aralıklarda artıp azalan fonksiyonlara ise **parçalı monoton** fonksiyon denir (örneğin $f(x) = x^2$, $(-\\infty, 0]$ de azalan, $[0, \\infty)$ da artandır).',
      },
      { type: 'heading', text: '8. Tek ve Çift Fonksiyonlar ile Parçalanma Formülü' },
      {
        type: 'paragraph',
        text: 'Bir fonksiyonun $x$ ve $-x$ noktalarındaki değerlerini kıyaslamadan önce tanım kümesinin $0$ a göre **simetrik** olması gerekir; yani her $x \\in A$ için $-x \\in A$ olmalıdır. Örneğin $[0, \\infty)$ veya $[-1, 3]$ simetrik değildir; bu yüzden buralarda tanımlı bir fonksiyon ne tek ne de çift kabul edilir.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Çift ve Tek Fonksiyonlar',
        body: [
          'Simetrik bir $A$ kümesinde tanımlı $f: A \\to \\mathbb{R}$ için:',
          'Her $x \\in A$ için $f(-x) = f(x)$ ise $f$ **çift** fonksiyondur; grafiği $y$-eksenine göre simetriktir.',
          'Her $x \\in A$ için $f(-x) = -f(x)$ ise $f$ **tek** fonksiyondur; grafiği orijine göre simetriktir.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Güzel ve şaşırtıcı bir gerçek şudur: simetrik bir kümede tanımlı her fonksiyon, biri çift biri tek iki fonksiyonun toplamı olarak benzersiz biçimde yazılabilir. Mantık çok basittir: $f(x)$ ile $f(-x)$ i toplarsak işaret değişimine karşı dayanıklı (çift) bir ifade, çıkarırsak işaret değiştiren (tek) bir ifade elde ederiz; ikiye böldüğümüzde toplam tam olarak $f(x)$ i geri verir:',
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
f(x) &= \underbrace{\frac{f(x) + f(-x)}{2}}_{f_{\text{c}}(x) \text{ (çift)}} + \underbrace{\frac{f(x) - f(-x)}{2}}_{f_{\text{t}}(x) \text{ (tek)}} \\
f_{\text{c}}(-x) &= \frac{f(-x) + f(x)}{2} = f_{\text{c}}(x), \qquad
f_{\text{t}}(-x) = \frac{f(-x) - f(x)}{2} = -f_{\text{t}}(x)
\end{aligned}`,
        caption: 'Her fonksiyonun çift ve tek bileşenlerine ayrıştırılması',
      },
      {
        type: 'paragraph',
        text: 'İstisnai bir bilgi olarak $f(x) = 0$ sıfır fonksiyonu hem $f(-x) = f(x)$ hem $f(-x) = -f(x)$ eşitliklerini sağladığı için hem tek hem çift olan tek fonksiyondur.',
      },
      { type: 'heading', text: '9. Sınırlı ve Periyodik Fonksiyonlar' },
      {
        type: 'paragraph',
        text: 'Bir fonksiyonun tüm çıktıları yatay bir şerit içinde kalıyorsa ona **sınırlı** fonksiyon denir. Geometrik olarak grafiğin tümü bir $y = m$ doğrusunun üstünde veya bir $y = M$ doğrusunun altında kalır.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Sınırlılık ve Periyodiklik',
        body: [
          '**Alttan / üstten sınırlı:** Her $x \\in A$ için $m \\le f(x)$ sağlayan bir $m \\in \\mathbb{R}$ varsa alttan sınırlı, $f(x) \\le M$ sağlayan bir $M \\in \\mathbb{R}$ varsa üstten sınırlıdır. Hem alttan hem üstten sınırlı olan (eşdeğer olarak $|f(x)| \\le K$ sağlayan) fonksiyona **sınırlı fonksiyon** denir.',
          '**Periyodik fonksiyon:** Her $x \\in A$ için $x + T \\in A$ ve $f(x + T) = f(x)$ olacak biçimde bir $T > 0$ varsa $f$ periyodiktir ve $T$ ye bir periyot denir. Bu pozitif $T$ sayılarının bir en küçüğü varsa buna **esas periyot** adı verilir.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Örneğin $f(x) = x^2$ alttan $0$ ile sınırlıdır ama üstten sınırlı değildir. Periyodik fonksiyonlara ise bir deseni yatayda düzenli aralıklarla kopyalanan eğriler gibi bakabilirsin; Bölüm 1.4 te trigonometrik fonksiyonların ve $x - [\\![x]\\!]$ gibi kesirli kısım fonksiyonunun esas periyotlarını ayrıntılı olarak inceleyeceğiz.',
      },
      {
        type: 'table',
        headers: ['Özellik', 'Cebirsel Koşul', 'Geometrik Anlam'],
        rows: [
          ['Birebirlik', '$f(x_1) = f(x_2) \\implies x_1 = x_2$', 'Her yatay doğru grafiği en fazla 1 kez keser'],
          ['Çift fonksiyon', '$f(-x) = f(x)$ (simetrik tanım kümesi)', 'Grafik $y$-eksenine göre simetrik'],
          ['Tek fonksiyon', '$f(-x) = -f(x)$ (simetrik tanım kümesi)', 'Grafik orijine göre simetrik'],
          ['Kesin artan', '$x_1 < x_2 \\implies f(x_1) < f(x_2)$', 'Grafik soldan sağa sürekli yükselir'],
          ['Sınırlı', '$|f(x)| \\le K$', 'Grafik $[-K, K]$ yatay şeridinde kalır'],
          ['Periyodik', '$f(x + T) = f(x)$ ($T > 0$)', 'Grafik her $T$ birimde kendini tekrarlar'],
        ],
        caption: 'Fonksiyonların temel niteliksel özelliklerinin özeti',
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t1-ex1',
        title: 'Köklü ve Rasyonel Bir Fonksiyonun Doğal Tanım Kümesi',
        problem: String.raw`$f(x) = \sqrt{\frac{x - 1}{x + 2}} + \frac{1}{x - 3}$ fonksiyonunun doğal tanım kümesini bulunuz.`,
        steps: [
          String.raw`**Adım 1 (Kısıtları belirleme):** Karekök içi negatif olamaz ve hiçbir payda sıfır olamaz. Dolayısıyla $\frac{x - 1}{x + 2} \ge 0$, $x + 2 \neq 0$ ve $x - 3 \neq 0$ koşulları aynı anda sağlanmalıdır.`,
          String.raw`**Adım 2 (İşaret tablosu için kökler):** Payın kökü $x = 1$ (eşitlik olduğu için dahil), paydanın kökü $x = -2$ (tanımsızlık yarattığı için hariç).`,
          String.raw`**Adım 3 (Aralıklarda işaret testi):** $x = -3$ için $\frac{-4}{-1} = 4 > 0$ ($+$); $x = 0$ için $\frac{-1}{2} < 0$ ($-$); $x = 2$ için $\frac{1}{4} > 0$ ($+$).`,
          String.raw`**Adım 4 (Koşulları kesiştirme):** Kesir koşulundan $(-\infty, -2) \cup [1, \infty)$ gelir. İkinci terimden gelen $x \neq 3$ kısıtını çıkardığımızda doğal tanım kümesi $(-\infty, -2) \cup [1, 3) \cup (3, \infty)$ olur.`,
        ],
        finalAnswer: String.raw`$D_f = (-\infty, -2) \cup [1, 3) \cup (3, \infty)$`,
      },
      {
        id: 'ch1-t1-ex2',
        title: 'Köklü Fonksiyonun Tanım ve Görüntü Kümesi',
        problem: String.raw`$f(x) = 3 - \sqrt{4 - x^2}$ fonksiyonunun tanım ve görüntü kümesini bulunuz.`,
        steps: [
          String.raw`**Adım 1 (Tanım kümesi):** Çift dereceli kökün içi negatif olamayacağından $4 - x^2 \ge 0 \implies x^2 \le 4 \implies -2 \le x \le 2$ elde edilir. Böylece $D_f = [-2, 2]$.`,
          String.raw`**Adım 2 (İfade zinciriyle görüntü aralığı):** $x \in [-2, 2]$ iken $0 \le x^2 \le 4$ olur. Eksiyle çarpıp $4$ eklersek $0 \le 4 - x^2 \le 4$ buluruz.`,
          String.raw`**Adım 3 (Karekök ve dönüşüm):** Karekök artan olduğundan $0 \le \sqrt{4 - x^2} \le 2$. Eksiyle çarpıp $3$ eklersek $-2 \le -\sqrt{4 - x^2} \le 0 \implies 1 \le 3 - \sqrt{4 - x^2} \le 3$ olur.`,
          String.raw`**Adım 4 (Uç değerlerin alındığını doğrulama):** $f(0) = 3 - \sqrt{4} = 1$ ve $f(\pm 2) = 3 - 0 = 3$ olduğundan $[1, 3]$ aralığındaki her değer gerçekten üretilir.`,
        ],
        finalAnswer: String.raw`$D_f = [-2, 2]$, görüntü kümesi $[1, 3]$`,
      },
      {
        id: 'ch1-t1-ex3',
        title: 'Bileşke Fonksiyon ve Tanım Kümesi Karşılaştırması',
        problem: String.raw`$f(x) = \frac{1}{x - 2}$ ve $g(x) = \sqrt{x + 1}$ fonksiyonları için $(f \circ g)(x)$ ile $(g \circ f)(x)$ ifadelerini ve tanım kümelerini bularak değişmeli olmadıklarını gösteriniz.`,
        steps: [
          String.raw`**Adım 1 (Temel tanım kümeleri):** $D_f = \mathbb{R} \setminus \{2\}$ ve $D_g = [-1, \infty)$ tir.`,
          String.raw`**Adım 2 ($(f \circ g)(x)$ hesabı ve tanım kümesi):** $(f \circ g)(x) = f(\sqrt{x + 1}) = \frac{1}{\sqrt{x + 1} - 2}$. Tanım kümesi için $x \in D_g$ yani $x \ge -1$ ve $g(x) \in D_f$ yani $\sqrt{x + 1} \neq 2 \implies x + 1 \neq 4 \implies x \neq 3$ gerekir. Buradan $D_{f \circ g} = [-1, 3) \cup (3, \infty)$ olur.`,
          String.raw`**Adım 3 ($(g \circ f)(x)$ hesabı ve tanım kümesi):** $(g \circ f)(x) = g\!\left(\frac{1}{x - 2}\right) = \sqrt{\frac{1}{x - 2} + 1} = \sqrt{\frac{x - 1}{x - 2}}$. Tanım kümesi için $x \neq 2$ ve $\frac{x - 1}{x - 2} \ge 0$ gerekir. İşaret tablosundan $(-\infty, 1] \cup (2, \infty)$ elde edilir.`,
          String.raw`**Adım 4 (Karşılaştırma):** Hem kurallar hem tanım kümeleri tamamen farklıdır; dolayısıyla $f \circ g \neq g \circ f$.`,
        ],
        finalAnswer: String.raw`$(f \circ g)(x) = \frac{1}{\sqrt{x+1}-2}$ ($[-1, 3) \cup (3, \infty)$), $(g \circ f)(x) = \sqrt{\frac{x-1}{x-2}}$ ($(-\infty, 1] \cup (2, \infty)$)`,
      },
      {
        id: 'ch1-t1-ex4',
        title: 'Kesirli Doğrusal Fonksiyonun Birebirliği ve Tersi',
        problem: String.raw`$f: \mathbb{R} \setminus \{3\} \to \mathbb{R} \setminus \{2\}$, $f(x) = \frac{2x + 1}{x - 3}$ fonksiyonunun birebir örten olduğunu gösteriniz, tersini bulunuz ve $(f \circ f^{-1})(y) = y$ eşitliğini doğrulayınız.`,
        steps: [
          String.raw`**Adım 1 (Birebirlik):** $f(x_1) = f(x_2)$ alalım: $\frac{2x_1 + 1}{x_1 - 3} = \frac{2x_2 + 1}{x_2 - 3}$. İçler dışlar çarpımıyla $(2x_1 + 1)(x_2 - 3) = (2x_2 + 1)(x_1 - 3)$ bulunur. Açtığımızda $2x_1x_2 - 6x_1 + x_2 - 3 = 2x_1x_2 - 6x_2 + x_1 - 3 \implies -7x_1 = -7x_2 \implies x_1 = x_2$. Fonksiyon birebirdir.`,
          String.raw`**Adım 2 (Örtenlik ve $x$ i çekme):** $y \in \mathbb{R} \setminus \{2\}$ için $y = \frac{2x + 1}{x - 3}$ denkleminde $x$ i çözelim: $yx - 3y = 2x + 1 \implies x(y - 2) = 3y + 1 \implies x = \frac{3y + 1}{y - 2}$.`,
          String.raw`**Adım 3 (Bulunan $x$ in tanım kümesinde olduğunu kontrol):** $x = 3$ olsaydı $\frac{3y + 1}{y - 2} = 3 \implies 3y + 1 = 3y - 6 \implies 1 = -6$ çelişkisi çıkardı. Demek ki her $y \neq 2$ için bir $x \neq 3$ vardır; $f$ örtendir ve tersi $f^{-1}(x) = \frac{3x + 1}{x - 2}$ dir.`,
          String.raw`**Adım 4 (Doğrulama):** $f(f^{-1}(y)) = \frac{2 \cdot \frac{3y+1}{y-2} + 1}{\frac{3y+1}{y-2} - 3} = \frac{6y + 2 + y - 2}{3y + 1 - 3y + 6} = \frac{7y}{7} = y$.`,
        ],
        finalAnswer: String.raw`$f^{-1}: \mathbb{R} \setminus \{2\} \to \mathbb{R} \setminus \{3\}$, $f^{-1}(x) = \frac{3x + 1}{x - 2}$`,
      },
      {
        id: 'ch1-t1-ex5',
        title: 'Bir Fonksiyonu Çift ve Tek İki Fonksiyonun Toplamı Olarak Yazmak',
        problem: String.raw`$f(x) = \frac{x}{x^2 - x + 1}$ fonksiyonunu biri çift, biri tek iki fonksiyonun toplamı biçiminde yazınız.`,
        steps: [
          String.raw`**Adım 1 (Simetrik tanım kümesi kontrolü):** Paydanın diskriminantı $\Delta = (-1)^2 - 4(1)(1) = -3 < 0$ olduğundan payda hiç sıfır olmaz. Tanım kümesi tüm $\mathbb{R}$ dir ve $0$ a göre simetriktir.`,
          String.raw`**Adım 2 ($f(-x)$ ve ortak payda):** $f(-x) = \frac{-x}{(-x)^2 - (-x) + 1} = \frac{-x}{x^2 + x + 1}$. İki paydanın çarpımı $(x^2 - x + 1)(x^2 + x + 1) = (x^2 + 1)^2 - x^2 = x^4 + x^2 + 1$ dir.`,
          String.raw`**Adım 3 (Çift bileşen):** $f_{\text{c}}(x) = \frac{f(x) + f(-x)}{2} = \frac{1}{2} \cdot \frac{x(x^2 + x + 1) - x(x^2 - x + 1)}{x^4 + x^2 + 1} = \frac{1}{2} \cdot \frac{2x^2}{x^4 + x^2 + 1} = \frac{x^2}{x^4 + x^2 + 1}$.`,
          String.raw`**Adım 4 (Tek bileşen ve sağlama):** $f_{\text{t}}(x) = \frac{f(x) - f(-x)}{2} = \frac{1}{2} \cdot \frac{x(x^2 + x + 1) + x(x^2 - x + 1)}{x^4 + x^2 + 1} = \frac{1}{2} \cdot \frac{2x^3 + 2x}{x^4 + x^2 + 1} = \frac{x^3 + x}{x^4 + x^2 + 1}$. Gerçekten $f_{\text{c}}(-x) = f_{\text{c}}(x)$, $f_{\text{t}}(-x) = -f_{\text{t}}(x)$ ve $f_{\text{c}}(x) + f_{\text{t}}(x) = \frac{x(x^2+x+1)}{(x^2-x+1)(x^2+x+1)} = f(x)$ dir.`,
        ],
        finalAnswer: String.raw`$f(x) = \underbrace{\frac{x^2}{x^4 + x^2 + 1}}_{\text{çift}} + \underbrace{\frac{x^3 + x}{x^4 + x^2 + 1}}_{\text{tek}}$`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t1-q1',
        difficulty: 'Temel',
        prompt: String.raw`$f(x) = \frac{\sqrt{5 - x}}{x^2 - 4}$ fonksiyonunun doğal tanım kümesini bulunuz.`,
        hint: String.raw`Kök içi negatif olmamalı ve paydanın iki kökünü dışarıda bırakmalısın.`,
        answer: String.raw`$(-\infty, -2) \cup (-2, 2) \cup (2, 5]$`,
        steps: [
          String.raw`Paydaki karekökün reel olması için $5 - x \ge 0 \implies x \le 5$ olmalıdır.`,
          String.raw`Paydanın sıfır olmaması için $x^2 - 4 \neq 0 \implies x \neq -2$ ve $x \neq 2$ olmalıdır.`,
          String.raw`$(-\infty, 5]$ aralığından $\{-2, 2\}$ çıkarılınca $(-\infty, -2) \cup (-2, 2) \cup (2, 5]$ elde edilir.`,
        ],
      },
      {
        id: 'ch1-t1-q2',
        difficulty: 'Temel',
        prompt: String.raw`$f(2x - 1) = 4x + 5$ eşitliğini sağlayan $f(x)$ kuralını ve $f(3)$ değerini bulunuz.`,
        hint: String.raw`$u = 2x - 1$ dönüşümü yapıp $x$ i $u$ cinsinden yaz.`,
        answer: String.raw`$f(x) = 2x + 7$, $f(3) = 13$`,
        steps: [
          String.raw`$u = 2x - 1$ diyelim; buradan $x = \frac{u + 1}{2}$ elde edilir.`,
          String.raw`Bunu sağ tarafta yerine yazarsak $f(u) = 4 \cdot \frac{u + 1}{2} + 5 = 2(u + 1) + 5 = 2u + 7$ olur.`,
          String.raw`Değişkeni $x$ ile değiştirirsek $f(x) = 2x + 7$ ve $f(3) = 2(3) + 7 = 13$ bulunur. Kontrol: $f(2x - 1) = 2(2x - 1) + 7 = 4x + 5$.`,
        ],
      },
      {
        id: 'ch1-t1-q3',
        difficulty: 'Orta',
        prompt: String.raw`$f: [3, \infty) \to \mathbb{R}$, $f(x) = x^2 - 6x + 5$ fonksiyonunun kesin artan olduğunu gösteriniz ve tersini (tanım ve görüntü kümesiyle) bulunuz.`,
        hint: String.raw`Önce tam kareye tamamla: $(x - 3)^2 - 4$.`,
        answer: String.raw`$f^{-1}(x) = 3 + \sqrt{x + 4}$, $D_{f^{-1}} = [-4, \infty)$, görüntü kümesi $[3, \infty)$`,
        steps: [
          String.raw`Tam kareye tamamlama: $f(x) = (x - 3)^2 - 4$.`,
          String.raw`$3 \le x_1 < x_2$ seçelim. $0 \le x_1 - 3 < x_2 - 3$ olduğundan kare alındığında $(x_1 - 3)^2 < (x_2 - 3)^2$ ve dolayısıyla $f(x_1) < f(x_2)$ olur. Yani $f$ kesin artandır ve birebirdir.`,
          String.raw`$x \ge 3$ iken $(x - 3)^2 \ge 0$ olduğundan görüntü kümesi $[-4, \infty)$ tur.`,
          String.raw`$y = (x - 3)^2 - 4 \implies (x - 3)^2 = y + 4$. Tanım kümesinde $x \ge 3$ olduğundan $x - 3 \ge 0$ dır; artı kökü alırız: $x - 3 = \sqrt{y + 4} \implies x = 3 + \sqrt{y + 4}$.`,
          String.raw`Sonuçta $f^{-1}: [-4, \infty) \to [3, \infty)$, $f^{-1}(x) = 3 + \sqrt{x + 4}$ bulunur.`,
        ],
      },
      {
        id: 'ch1-t1-q4',
        difficulty: 'Orta',
        prompt: String.raw`$g(x) = \frac{x^3}{x^2 + 4}$, $h(x) = x^4 - 3x^2 + 2$ ve $[-1, 2]$ üzerinde tanımlı $k(x) = x^2$ fonksiyonlarının tek, çift ya da hiçbiri olduğunu gerekçesiyle belirleyiniz.`,
        hint: String.raw`Formülü kontrol etmeden önce tanım kümesinin $0$ a göre simetrik olup olmadığına bak.`,
        answer: String.raw`$g$ tek, $h$ çift, $k$ ne tek ne çift`,
        steps: [
          String.raw`$g$ nin tanım kümesi $\mathbb{R}$ (simetrik). $g(-x) = \frac{(-x)^3}{(-x)^2 + 4} = \frac{-x^3}{x^2 + 4} = -g(x)$ olduğundan $g$ tektir.`,
          String.raw`$h$ nin tanım kümesi $\mathbb{R}$ (simetrik). $h(-x) = (-x)^4 - 3(-x)^2 + 2 = x^4 - 3x^2 + 2 = h(x)$ olduğundan $h$ çifttir.`,
          String.raw`$k(x) = x^2$ formülü çift gibi görünse de tanım kümesi $[-1, 2]$ simetrik değildir ($2 \in D_k$ ancak $-2 \notin D_k$). Bu yüzden $k$ ne tek ne de çifttir.`,
        ],
      },
      {
        id: 'ch1-t1-q5',
        difficulty: 'İleri',
        prompt: String.raw`$f$, bir $I$ aralığında pozitif değerli ve kesin artan olsun. $g(x) = \frac{1}{f(x)}$ in $I$ da kesin azalan olduğunu ispatlayınız. Ayrıca $p(x) = \frac{x^2}{x^2 + 1}$ fonksiyonunun $\mathbb{R}$ üzerinde sınırlı olup olmadığını belirleyiniz.`,
        hint: String.raw`İlk kısım için $0 < f(x_1) < f(x_2)$ eşitsizliğini $f(x_1)f(x_2)$ ye böl. İkinci kısım için $p(x) = 1 - \frac{1}{x^2 + 1}$ yaz.`,
        answer: String.raw`$g$ kesin azalandır; $p$ sınırlıdır ve $0 \le p(x) < 1$`,
        steps: [
          String.raw`Her $x_1, x_2 \in I$ için $x_1 < x_2$ olsun. $f$ kesin artan ve pozitif değerli olduğundan $0 < f(x_1) < f(x_2)$ dir.`,
          String.raw`Çarpımları $f(x_1)f(x_2) > 0$ olduğundan eşitsizliğin iki yanını bu pozitif sayıya bölmek yön değiştirmez: $\frac{1}{f(x_2)} < \frac{1}{f(x_1)}$, yani $g(x_1) > g(x_2)$. Bu nedenle $g$, $I$ da kesin azalandır.`,
          String.raw`$p(x) = \frac{x^2 + 1 - 1}{x^2 + 1} = 1 - \frac{1}{x^2 + 1}$. Her $x \in \mathbb{R}$ için $x^2 \ge 0 \implies x^2 + 1 \ge 1 \implies 0 < \frac{1}{x^2 + 1} \le 1$.`,
          String.raw`Buradan $-1 \le -\frac{1}{x^2 + 1} < 0 \implies 0 \le p(x) < 1$ elde edilir. $p$ alttan $0$ ile (bu değer $x = 0$ da alınır), üstten $1$ ile (hiçbir $x$ te ulaşılmaz) sınırlı olduğundan sınırlı bir fonksiyondur.`,
        ],
      },
    ],
  },

  {
    id: 'ch1-t2',
    chapterId: 'ch1',
    number: '1.2',
    title: 'Bazı Özel Fonksiyonlar',
    shortSummary:
      'Parçalı, mutlak değer, işaret (sgn) ve tam değer fonksiyonlarının tanım ve grafikleri.',
    pdfPages: 'Kitap s. 45–49',
    blocks: [
      { type: 'heading', text: '1. Kuvvet, Polinom, Rasyonel ve Kısıtlanmış Fonksiyonlar' },
      {
        type: 'paragraph',
        text: 'Kalkülüsün temel yapı taşları basit kurallardan doğar. $n \\in \\mathbb{N}$ için $f(x) = x^n$ biçimindeki fonksiyonlara **kuvvet fonksiyonu** denir. $n$ çift ise $(-x)^n = x^n$ olduğu için fonksiyon çifttir ve grafiği $y$-eksenine göre simetriktir; $n$ tek ise $(-x)^n = -x^n$ olduğu için fonksiyon tektir ve grafiği orijine göre simetriktir. Dikkat: $|x| < 1$ iken yüksek kuvvetler $0$ a daha hızlı yaklaşır ($x^4 < x^2$), $|x| > 1$ iken ise çok daha hızlı büyür ($x^4 > x^2$).',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Polinom, Rasyonel Fonksiyon ve Kısıtlama',
        body: [
          '**Polinom fonksiyonu:** $n \\in \\mathbb{N}$ ve $a_n \\neq 0$ olmak üzere $p(x) = a_n x^n + a_{n-1}x^{n-1} + \\dots + a_1 x + a_0$ biçimindeki $p: \\mathbb{R} \\to \\mathbb{R}$ fonksiyonuna $n$. dereceden polinom denir. Eğer $r$, $m$ katlı bir kök ise $p(x) = (x - r)^m q(x)$ ($q(r) \\neq 0$) biçiminde çarpanlara ayrılır.',
          '**Rasyonel fonksiyon:** $p$ ve $q$ ($q \\neq 0$) iki polinom olmak üzere $f(x) = \\frac{p(x)}{q(x)}$ biçimindedir. Tanım kümesi $\\mathbb{R} \\setminus \\{x : q(x) = 0\\}$ dır; her polinom paydası $1$ olan bir rasyonel fonksiyondur.',
          '**Kısıtlama:** $f: A \\to B$ ve $E \\subseteq A$ iken her $x \\in E$ için $g(x) = f(x)$ olan $g: E \\to B$ fonksiyonuna $f$ nin $E$ ye kısıtlanması denir ve $f|_E$ ile gösterilir. Kural değişmez, yalnız tanım kümesi daraltılır.',
        ],
      },
      { type: 'heading', text: '2. Parçalı Fonksiyonlar' },
      {
        type: 'paragraph',
        text: 'Gerçek hayattaki pek çok kural tek bir cebirsel formülle anlatılamaz: vergi dilimleri, kargo ücretleri, frenleme mesafeleri farklı aralıklarda farklı formüller kullanır. Tanım kümesinin ayrık alt aralıklarında farklı kurallarla tanımlanan fonksiyonlara **parçalı fonksiyon** denir. Bu fonksiyonların sınır noktalarına **kritik nokta** (eklem noktası) adı verilir; değerlendirme yaparken önce $x$ in hangi aralığa düştüğüne bakmak zorunludur.',
      },
      {
        type: 'formula',
        latex: String.raw`f(x) = \begin{cases}
x + 2, & x < 0 \\
x^2, & 0 \le x < 2 \\
3, & x \ge 2
\end{cases}`,
        caption: 'Üç farklı kuraldan oluşan bir parçalı fonksiyon örneği',
      },
      { type: 'heading', text: '3. Mutlak Değer Fonksiyonu: Uzaklık Sezgisi' },
      {
        type: 'paragraph',
        text: '$|x|$ ifadesi $x$ sayısının sayı doğrusu üzerindeki sıfıra olan uzaklığıdır; bu yüzden asla negatif olamaz. Daha genel olarak $|f(x)|$, bir fonksiyonun işaretini silip sadece büyüklüğünü bırakan bir parçalı fonksiyondur.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Mutlak Değer Fonksiyonu',
        body: [
          '$A \\subseteq \\mathbb{R}$ ve $f: A \\to \\mathbb{R}$ olmak üzere $|f|: A \\to \\mathbb{R}$ fonksiyonu şöyle tanımlanır:',
        ],
        latex: String.raw`|f|(x) = |f(x)| = \begin{cases}
f(x), & f(x) \ge 0 \\
-f(x), & f(x) < 0
\end{cases}`,
      },
      {
        type: 'paragraph',
        text: 'Özellikle $y = |x|$ fonksiyonunun grafiği $x = 0$ da keskin bir V köşesi oluşturur. Birden fazla mutlak değerin toplamı veya farkını içeren fonksiyonlarda (örneğin $|x - a| + |x - b|$) izlenecek standart yöntem şudur: her mutlak değerin içini sıfır yapan **kritik noktaları** sayı doğrusunda işaretle, sayı doğrusunu bölgelere ayır ve her bölgede her mutlak değerin içinin işaretine göre dışarı çıkar.',
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Faydalı Geometrik Kısayol: İki Uzaklığın Toplamı',
        body: [
          '$f(x) = |x - a| + |x - b|$ ($a < b$) fonksiyonu, $x$ noktasının $a$ ve $b$ noktalarına olan uzaklıklarının toplamıdır. $x$, $[a, b]$ aralığının içindeyse bu toplam sabit ve minimum değer olan $|b - a|$ ya eşittir; aralığın dışına çıkıldıkça doğrusal olarak büyür.',
        ],
      },
      { type: 'heading', text: '4. İşaret Fonksiyonu (sgn): Sadece Yönü Saklamak' },
      {
        type: 'paragraph',
        text: 'Bazen bir büyüklüğün kaç olduğu değil, yalnızca pozitif mi, negatif mi, yoksa sıfır mı olduğu önemlidir. Örneğin $f(x) = x^2 - 4$ ün hangi aralıklarda pozitif kaldığını bilmek isteriz. **İşaret (signum) fonksiyonu**, sayıyı $+1$, $0$ veya $-1$ e indirger.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'İşaret (Signum) Fonksiyonu',
        body: [
          '$f: A \\subseteq \\mathbb{R} \\to \\mathbb{R}$ olmak üzere $f$ nin işaret fonksiyonu $\\operatorname{sgn} f$ biçiminde gösterilir ve şöyle tanımlanır:',
          '$f(x) > 0$ için $\\frac{|f(x)|}{f(x)} = 1$, $f(x) < 0$ için $\\frac{|f(x)|}{f(x)} = -1$ olduğundan ikinci biçim doğrudan ilkinden çıkar. Ayrıca $f(x) = |f(x)| \\cdot \\operatorname{sgn}(f(x))$ özdeşliği her $x$ te doğrudur.',
        ],
        latex: String.raw`\operatorname{sgn}(f(x)) = \begin{cases}
\dfrac{|f(x)|}{f(x)}, & f(x) \neq 0 \\[6pt]
0, & f(x) = 0
\end{cases}
= \begin{cases}
1, & f(x) > 0 \\
0, & f(x) = 0 \\
-1, & f(x) < 0
\end{cases}`,
      },
      {
        type: 'paragraph',
        text: 'Bir $\\operatorname{sgn}(f(x))$ ifadesinin parçalı halini bulmak için $f(x) = 0$ kökleri ve varsa tanımsızlık noktalarıyla işaret tablosu kurulur. Dikkat: $f$ in tanımsız olduğu noktalarda $\\operatorname{sgn}(f(x))$ de tanımsızdır; oralarda değer $0$ yazılmaz!',
      },
      { type: 'heading', text: '5. Tam Değer (Taban) Fonksiyonu ve Kesirli Kısım' },
      {
        type: 'paragraph',
        text: 'Sayı doğrusunda bir $x$ sayısına dur ve kendinden büyük olmayan en büyük tam sayıyı görmek için sola doğru yürüyüp ilk tam sayıda dur. İşte tam değer fonksiyonu $[\\![x]\\!]$ tam olarak bu işlemdir: tam sayı ise olduğu yerde kalır, değilse daima **solundaki** tam sayıya yuvarlanır.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Tam Değer (Tam Kısım) Fonksiyonu',
        body: [
          'Her $x \\in \\mathbb{R}$ için $x$ sayısından büyük olmayan en büyük tam sayıya $x$ in **tam değeri** denir ve $[\\![x]\\!]$ (bazen $\\lfloor x \\rfloor$) ile gösterilir.',
          'Bir $p \\in \\mathbb{Z}$ tam sayısı için temel karakterizasyon şudur:',
        ],
        latex: String.raw`[\![x]\!] = p \iff p \le x < p + 1 \quad (p \in \mathbb{Z})`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Negatif Sayılarda Sık Yapılan Tuzak',
        body: [
          'Virgülden sonrasını atmak yalnız pozitif sayılarda işe yarar! Örneğin $[\\![2.7]\\!] = 2$ dir, ancak $[\\![-2.7]\\!]$ sayısı $-2$ değil **$-3$** tür; çünkü $-3 \\le -2.7 < -2$ eşitsizliği sağlanır ($-2$, $-2.7$ den büyüktür).',
        ],
      },
      {
        type: 'paragraph',
        text: 'Tam değer fonksiyonunun grafiği her tam sayıda $1$ birim sıçrayan merdiven basamaklarına benzer: her $[p, p + 1)$ aralığının sol ucu dolu nokta, sağ ucu boş halkadır. Bu merdivenin en önemli cebirsel özellikleri şunlardır:',
      },
      {
        type: 'list',
        items: [
          '**Sınır eşitsizliği:** Her $x \\in \\mathbb{R}$ için $[\\![x]\\!] \\le x < [\\![x]\\!] + 1$ (eşdeğer olarak $x - 1 < [\\![x]\\!] \\le x$).',
          '**Tam sayı kaydırma:** Her $x \\in \\mathbb{R}$ ve $m \\in \\mathbb{Z}$ için $[\\![x + m]\\!] = [\\![x]\\!] + m$.',
          '**Kesirli kısım:** $f(x) = x - [\\![x]\\!]$ daima $[0, 1)$ aralığında değer alır ve $f(x + 1) = (x + 1) - ([\\![x]\\!] + 1) = f(x)$ olduğundan esas periyodu $1$ olan testere dişi grafiği çizer.',
          '**Dikkat:** $[\\![x + y]\\!]$ her zaman $[\\![x]\\!] + [\\![y]\\!]$ ye eşit değildir! Örneğin $[\\![0.6 + 0.7]\\!] = [\\![1.3]\\!] = 1$, oysa $[\\![0.6]\\!] + [\\![0.7]\\!] = 0 + 0 = 0$ dır.',
        ],
      },
      {
        type: 'diagram',
        diagramId: 'special-functions',
        caption: 'Üç temel özel fonksiyon: mutlak değer |x|, işaret fonksiyonu sgn(x) ve tam değer fonksiyonu [[x]]',
      },
      {
        type: 'table',
        headers: ['Fonksiyon', 'Tanım Kümesi', 'Görüntü Kümesi', 'Grafik Özelliği / Kritik Nokta'],
        rows: [
          ['$f(x) = |x|$', '$\\mathbb{R}$', '$[0, \\infty)$', '$x = 0$ da keskin köşe, çift fonksiyon'],
          ['$f(x) = \\operatorname{sgn}(x)$', '$\\mathbb{R}$', '$\\{-1, 0, 1\\}$', '$x = 0$ da sıçrama, tek fonksiyon'],
          ['$f(x) = [\\![x]\\!]$', '$\\mathbb{R}$', '$\\mathbb{Z}$', 'Her tam sayıda $1$ birim basamak sıçraması'],
          ['$f(x) = x - [\\![x]\\!]$', '$\\mathbb{R}$', '$[0, 1)$', 'Periyot $1$, testere dişi eğrisi'],
        ],
        caption: 'Bölüm 1.2 deki temel özel fonksiyonların karşılaştırması',
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t2-ex1',
        title: 'Polinom Kök Katlılığı ve Rasyonel Fonksiyonun Tanım Kümesi',
        problem: String.raw`$p(x) = x^5 - 2x^4 + x^3$ polinomunun reel köklerini ve katlılıklarını, ayrıca $r(x) = \frac{x + 2}{x^3 - 3x^2 - 4x}$ rasyonel fonksiyonunun tanım kümesini bulunuz.`,
        steps: [
          String.raw`**Adım 1 ($p(x)$ i çarpanlara ayırma):** Ortak çarpan $x^3$ dışarı alınır: $p(x) = x^3(x^2 - 2x + 1) = x^3(x - 1)^2$.`,
          String.raw`**Adım 2 (Kökler ve katlılıklar):** $x = 0$ kökü $3$ katlı, $x = 1$ kökü $2$ katlı reel köktür (derece $5 = 3 + 2$).`,
          String.raw`**Adım 3 ($r(x)$ in paydasının kökleri):** Paydayı sıfıra eşitleyelim: $x^3 - 3x^2 - 4x = x(x^2 - 3x - 4) = x(x + 1)(x - 4) = 0 \implies x \in \{-1, 0, 4\}$.`,
          String.raw`**Adım 4 (Tanım kümesi):** Payda bu üç noktada sıfır olduğundan $D_r = \mathbb{R} \setminus \{-1, 0, 4\}$ olur.`,
        ],
        finalAnswer: String.raw`$p$ nin kökleri $0$ ($3$ katlı) ve $1$ ($2$ katlı); $D_r = \mathbb{R} \setminus \{-1, 0, 4\}$`,
      },
      {
        id: 'ch1-t2-ex2',
        title: 'İki Mutlak Değerin Toplamını Parçalı Yazmak ve Minimumu Bulmak',
        problem: String.raw`$f(x) = |x - 1| + |x + 2|$ fonksiyonunu parçalı biçimde yazınız, minimum değerini ve görüntü kümesini bulunuz.`,
        steps: [
          String.raw`**Adım 1 (Kritik noktalar):** Mutlak değer içlerini sıfır yapan değerler $x + 2 = 0 \implies x = -2$ ve $x - 1 = 0 \implies x = 1$ dir. Sayı doğrusu üç bölgeye ayrılır: $(-\infty, -2)$, $[-2, 1)$ ve $[1, \infty)$.`,
          String.raw`**Adım 2 ($x < -2$ bölgesi):** Her iki ifade negatiftir: $f(x) = -(x - 1) - (x + 2) = -x + 1 - x - 2 = -2x - 1$.`,
          String.raw`**Adım 3 ($-2 \le x < 1$ bölgesi):** $x - 1 < 0$ ve $x + 2 \ge 0$ dır: $f(x) = -(x - 1) + (x + 2) = -x + 1 + x + 2 = 3$.`,
          String.raw`**Adım 4 ($x \ge 1$ bölgesi ve kontrol):** Her iki ifade negatif değildir: $f(x) = (x - 1) + (x + 2) = 2x + 1$. Eklem noktaları uyumludur: $x = -2$ için $-2(-2) - 1 = 3$ ve $x = 1$ için $2(1) + 1 = 3$.`,
          String.raw`**Adım 5 (Minimum ve görüntü kümesi):** $x < -2$ de $-2x - 1 > 3$, $[-2, 1]$ de sabit $3$, $x > 1$ de $2x + 1 > 3$ olduğundan minimum değer $3$ ($= |1 - (-2)|$) ve görüntü kümesi $[3, \infty)$ tur.`,
        ],
        finalAnswer: String.raw`Parçalı hali: $-2x - 1$ ($x < -2$), $3$ ($-2 \le x < 1$), $2x + 1$ ($x \ge 1$); minimum $3$, görüntü $[3, \infty)$`,
      },
      {
        id: 'ch1-t2-ex3',
        title: 'İkinci Dereceden Bir İfadenin İşaret Fonksiyonu',
        problem: String.raw`$f(x) = \operatorname{sgn}(x^2 - x - 6)$ fonksiyonunun parçalı ifadesini işaret tablosuyla elde ediniz.`,
        steps: [
          String.raw`**Adım 1 (Kökleri bulma):** $x^2 - x - 6 = (x - 3)(x + 2) = 0 \implies x_1 = -2$, $x_2 = 3$.`,
          String.raw`**Adım 2 (İşaret analizi):** Başkatsayı $+1 > 0$ olduğundan köklerin dışında ($x < -2$ veya $x > 3$) ifade pozitif, kökler arasında ($-2 < x < 3$) negatiftir; kontrol için $x = 0 \implies -6 < 0$.`,
          String.raw`**Adım 3 (Parçalı yazım):** $\operatorname{sgn}$ tanımına göre pozitif yerlerde $1$, köklerde $0$, negatif yerlerde $-1$ yazılır.`,
        ],
        finalAnswer: String.raw`$\operatorname{sgn}(x^2 - x - 6) = \begin{cases} 1, & x < -2 \text{ veya } x > 3 \\ 0, & x = -2 \text{ veya } x = 3 \\ -1, & -2 < x < 3 \end{cases}$`,
      },
      {
        id: 'ch1-t2-ex4',
        title: 'Ölçekli Tam Değer ve Tam Değer İçeren Tanım Kümesi',
        problem: String.raw`$[-1, 1]$ aralığında $f(x) = [\![2x]\!]$ fonksiyonunu parçalı yazınız ve $g(x) = \frac{\sqrt{2 - [\![x]\!]}}{[\![x]\!] + 1}$ fonksiyonunun doğal tanım kümesini bulunuz.`,
        steps: [
          String.raw`**Adım 1 ($[\![2x]\!]$ için alt aralıklar):** $2x$ in tam sayı olduğu noktalar $x = -\frac{1}{2}, 0, \frac{1}{2}, 1$ dir; alt aralık boyu $\frac{1}{2}$ olur.`,
          String.raw`**Adım 2 (Her aralıkta değer):** $-1 \le x < -\frac{1}{2} \implies -2 \le 2x < -1 \implies -2$; $-\frac{1}{2} \le x < 0 \implies -1$; $0 \le x < \frac{1}{2} \implies 0$; $\frac{1}{2} \le x < 1 \implies 1$; ve uç nokta $x = 1 \implies [\![2]\!] = 2$.`,
          String.raw`**Adım 3 ($g(x)$ için karekök koşulu):** $2 - [\![x]\!] \ge 0 \implies [\![x]\!] \le 2$. Bir tam sayının $2$ den küçük veya eşit olması için $x < 3$ gerekir (örneğin $x = 2.99 \implies [\![x]\!] = 2$, ama $x = 3 \implies [\![3]\!] = 3$).`,
          String.raw`**Adım 4 ($g(x)$ için payda koşulu):** $[\![x]\!] + 1 \neq 0 \implies [\![x]\!] \neq -1 \implies x \notin [-1, 0)$. İki koşulu birleştirirsek $D_g = (-\infty, -1) \cup [0, 3)$ elde edilir.`,
        ],
        finalAnswer: String.raw`$f$ basamak boyu $1/2$ olan merdiven fonksiyonudur; $D_g = (-\infty, -1) \cup [0, 3)$`,
      },
      {
        id: 'ch1-t2-ex5',
        title: 'Kesirli Kısım ve Bileşik Tam Değer: [[x^2]]',
        problem: String.raw`$f(x) = x - [\![x]\!]$ için $f(2.7)$ ve $f(-1.3)$ değerlerini karşılaştırınız; ardından $[0, 2]$ aralığında $h(x) = [\![x^2]\!]$ fonksiyonunu parçalı biçimde yazınız.`,
        steps: [
          String.raw`**Adım 1 (Kesirli kısım):** $f(2.7) = 2.7 - [\![2.7]\!] = 2.7 - 2 = 0.7$. Negatif sayıda dikkat: $[\![-1.3]\!] = -2$ olduğundan $f(-1.3) = -1.3 - (-2) = 0.7$. İki girdi arasında $2.7 - (-1.3) = 4 \in \mathbb{Z}$ fark olduğu için çıktılar eşittir!`,
          String.raw`**Adım 2 ($[\![x^2]\!]$ için tam sayı sınırları):** $x \in [0, 2]$ iken $x^2 \in [0, 4]$ tür. $x^2$ değerinin $0, 1, 2, 3, 4$ olduğu noktalar $x = 0, 1, \sqrt{2}, \sqrt{3}, 2$ dir.`,
          String.raw`**Adım 3 (Parçalı yazım):** $0 \le x < 1 \implies 0 \le x^2 < 1 \implies 0$; $1 \le x < \sqrt{2} \implies 1$; $\sqrt{2} \le x < \sqrt{3} \implies 2$; $\sqrt{3} \le x < 2 \implies 3$; ve $x = 2 \implies [\![4]\!] = 4$.`,
          String.raw`**Adım 4 (Gözlem):** $x$ büyüdükçe $x^2$ daha hızlı arttığı için basamak genişlikleri daralır ($1$, $\sqrt{2}-1 \approx 0.41$, $\sqrt{3}-\sqrt{2} \approx 0.32$, $2-\sqrt{3} \approx 0.27$).`,
        ],
        finalAnswer: String.raw`$f(2.7) = f(-1.3) = 0.7$; $h(x) = 0, 1, 2, 3, 4$ sırasıyla $[0,1), [1,\sqrt{2}), [\sqrt{2},\sqrt{3}), [\sqrt{3},2), \{2\}$ üzerinde`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t2-q1',
        difficulty: 'Temel',
        prompt: String.raw`$[\![3.9]\!]$, $[\![-3.1]\!]$, $[\![-5]\!]$, $\operatorname{sgn}(-0.01)$ ve $\operatorname{sgn}(0)$ değerlerini hesaplayınız.`,
        hint: String.raw`Tam değerde negatif sayılarda sola (daha küçük tam sayıya) gitmeyi unutma.`,
        answer: String.raw`$3$, $-4$, $-5$, $-1$, $0$`,
        steps: [
          String.raw`$3 \le 3.9 < 4 \implies [\![3.9]\!] = 3$.`,
          String.raw`$-4 \le -3.1 < -3 \implies [\![-3.1]\!] = -4$.`,
          String.raw`$-5$ zaten tam sayı olduğundan $[\![-5]\!] = -5$.`,
          String.raw`$-0.01 < 0 \implies \operatorname{sgn}(-0.01) = -1$ ve $\operatorname{sgn}(0) = 0$.`,
        ],
      },
      {
        id: 'ch1-t2-q2',
        difficulty: 'Temel',
        prompt: String.raw`$f(x) = \frac{1}{\sqrt{3 - |x - 1|}}$ fonksiyonunun doğal tanım kümesini bulunuz.`,
        hint: String.raw`Kök paydada olduğu için kök içi kesin pozitif ($> 0$) olmalıdır.`,
        answer: String.raw`$(-2, 4)$`,
        steps: [
          String.raw`Paydada karekök olduğundan $3 - |x - 1| > 0 \implies |x - 1| < 3$ gerekir.`,
          String.raw`Mutlak değer eşitsizliği açılırsa $-3 < x - 1 < 3$ olur.`,
          String.raw`Her tarafa $1$ eklersek $-2 < x < 4$, yani $D_f = (-2, 4)$ bulunur.`,
        ],
      },
      {
        id: 'ch1-t2-q3',
        difficulty: 'Orta',
        prompt: String.raw`$f(x) = 2|x - 1| - |x + 1|$ fonksiyonunu parçalı biçimde yazınız ve $f(-2)$, $f(0)$, $f(3)$ değerlerini hesaplayınız.`,
        hint: String.raw`Kritik noktalar $x = -1$ ve $x = 1$ dir.`,
        answer: String.raw`$-x + 3$ ($x < -1$), $-3x + 1$ ($-1 \le x < 1$), $x - 3$ ($x \ge 1$); $f(-2) = 5$, $f(0) = 1$, $f(3) = 0$`,
        steps: [
          String.raw`$x < -1$ için: $f(x) = -2(x - 1) - (-(x + 1)) = -2x + 2 + x + 1 = -x + 3$.`,
          String.raw`$-1 \le x < 1$ için: $f(x) = -2(x - 1) - (x + 1) = -2x + 2 - x - 1 = -3x + 1$.`,
          String.raw`$x \ge 1$ için: $f(x) = 2(x - 1) - (x + 1) = x - 3$.`,
          String.raw`Kontrol: $x = -1$ de $4 = 4$, $x = 1$ de $-2 = -2$. Değerler: $f(-2) = 5$, $f(0) = 1$, $f(3) = 0$.`,
        ],
      },
      {
        id: 'ch1-t2-q4',
        difficulty: 'Orta',
        prompt: String.raw`$f(x) = \sqrt{[\![x]\!]^2 - 1}$ fonksiyonunun doğal tanım kümesini bulunuz.`,
        hint: String.raw`$[\![x]\!]$ bir tam sayıdır; karesi $1$ den küçük olan tek tam sayı hangisidir?`,
        answer: String.raw`$(-\infty, 0) \cup [1, \infty) = \mathbb{R} \setminus [0, 1)$`,
        steps: [
          String.raw`Kök içi koşulu: $[\![x]\!]^2 - 1 \ge 0 \implies [\![x]\!]^2 \ge 1$.`,
          String.raw`$[\![x]\!] \in \mathbb{Z}$ olduğundan bu koşul $[\![x]\!] \neq 0$ ile eşdeğerdir.`,
          String.raw`$[\![x]\!] = 0 \iff 0 \le x < 1$ olduğundan $[0, 1)$ aralığını çıkarırız: $D_f = \mathbb{R} \setminus [0, 1)$.`,
        ],
      },
      {
        id: 'ch1-t2-q5',
        difficulty: 'İleri',
        prompt: String.raw`$f(x) = \operatorname{sgn}\!\left(\frac{x + 1}{x - 2}\right)$ fonksiyonunu tanım kümesini belirterek parçalı yazınız ve $[\![2x - 1]\!] = 3$ denkleminin çözüm kümesini bulunuz.`,
        hint: String.raw`$x = 2$ de içteki ifade tanımsızdır; tam değer denkleminde $p \le u < p + 1$ eşitsizliğini kullan.`,
        answer: String.raw`$D_f = \mathbb{R} \setminus \{2\}$, $+1$ ($x < -1$ veya $x > 2$), $0$ ($x = -1$), $-1$ ($-1 < x < 2$); çözüm kümesi $[2, 5/2)$`,
        steps: [
          String.raw`Payda $x - 2 = 0 \implies x = 2$ olduğundan $f(2)$ tanımsızdır ($D_f = \mathbb{R} \setminus \{2\}$). Payın kökü $x = -1$ dir.`,
          String.raw`İşaret tablosu: $x < -1$ için $(-)/(-) = +$; $-1 < x < 2$ için $(+)/(-) = -$; $x > 2$ için $(+)/(+) = +$. Bu yüzden $f(x) = 1$ ($x < -1$ veya $x > 2$), $0$ ($x = -1$), $-1$ ($-1 < x < 2$).`,
          String.raw`$[\![2x - 1]\!] = 3 \iff 3 \le 2x - 1 < 4$.`,
          String.raw`Her tarafa $1$ ekleyip $2$ ye bölersek $4 \le 2x < 5 \implies 2 \le x < \frac{5}{2}$, yani $[2, 5/2)$ bulunur.`,
        ],
      },
    ],
  },

  {
    id: 'ch1-t3',
    chapterId: 'ch1',
    number: '1.3',
    title: 'Bazı Pratik Çizimler',
    shortSummary: 'Öteleme, yansıtma, ölçekleme ile |f(x)| ve f(|x|) grafik dönüşümleri.',
    pdfPages: 'Kitap s. 50–52',
    blocks: [
      { type: 'heading', text: '1. Temel Fikir: Nokta Takibi' },
      {
        type: 'paragraph',
        text: 'Her yeni fonksiyonu sıfırdan nokta listesi yaparak çizmek yorucu ve hataya açıktır. Bir $y = f(x)$ ana eğrisini tanıdığında, ondan türetilen bütün akrabalarını sadece $A(a, b)$ gibi tipik bir noktanın nereye taşındığını izleyerek saniyeler içinde çizebilirsin. Dönüşüm kurallarını ezberlemek yerine bu nokta hareketini görmek seni işaret hatalarından kurtarır.',
      },
      { type: 'heading', text: '2. Ötelemeler: y = f(x - p) Neden Sağa Kayar?' },
      {
        type: 'paragraph',
        text: 'Çoğu öğrencinin ilk takıldığı yer şudur: eksi işareti sola çağrıştırırken $y = f(x - 3)$ grafiği neden $3$ birim **sağa** kayar? Bunu $f$ makinesinin gözüyle düşün. Diyelim ki ana eğride $(a, b)$ noktası var, yani $f(a) = b$. Yeni eğride aynı $b$ çıktısını üretmek için parantezin içinin yine $a$ olması gerekir:',
      },
      {
        type: 'formula',
        latex: String.raw`x - p = a \implies x = a + p \quad \Longrightarrow \quad A(a, b) \longmapsto B(a + p, b)`,
        caption: 'Yatay ötelemede girdi telafisi',
      },
      {
        type: 'paragraph',
        text: 'Girdi değerinden $p$ çıkarıldığı için makineyi eski haline getirmek adına bizim $x$ değerini $p$ kadar **artırmamız** gerekir. Bu yüzden $p > 0$ için $y = f(x - p)$ sağa, $y = f(x + p) = f(x - (-p))$ sola kayar. Dikey ötelemede ise değişiklik doğrudan çıktıdadır: $y = f(x) + k$ grafiğinde $A(a, b)$ noktası $B(a, b + k)$ ya gider ($k > 0$ ise yukarı, $k < 0$ ise aşağı).',
      },
      { type: 'heading', text: '3. Yansıtmalar ve x = p Doğrusuna Göre Simetri' },
      {
        type: 'paragraph',
        text: 'Eksi işareti dışarıdaysa çıktı tersine döner, içerideyse girdi tersine döner:',
      },
      {
        type: 'list',
        items: [
          '**$x$-eksenine göre yansıtma ($y = -f(x)$):** $(a, b) \\mapsto (a, -b)$. Eğri $x$-ekseni etrafında baş aşağı çevrilir.',
          '**$y$-eksenine göre yansıtma ($y = f(-x)$):** $(a, b) \\mapsto (-a, b)$. Eğri $y$-ekseni etrafında sağdan sola çevrilir.',
          '**$x = p$ doğrusuna göre yansıtma ($y = f(2p - x)$):** $(a, b)$ noktası $f$ üzerindeyse $x = 2p - a$ yazdığımızda $f(2p - (2p - a)) = f(a) = b$ olur; yani $(2p - a, b)$ noktası yeni eğri üzerindedir. $a$ ve $2p - a$ sayılarının orta noktası $\\frac{a + (2p - a)}{2} = p$ olduğundan bu iki nokta tam olarak **$x = p$ düşey doğrusuna göre simetriktir**.',
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Özel Durum Olarak y = f(-x)',
        body: [
          '$y = f(2p - x)$ kuralında $p = 0$ alırsan $y = f(-x)$ elde edersin; yani $y$-ekseni ($x = 0$) simetrisi, $x = p$ simetrisinin özel halidir. Örneğin $f(6 - x)$ ifadesinde $2p = 6 \\implies p = 3$ olduğundan grafik $x = 3$ doğrusuna göre yansıtılır.',
        ],
      },
      { type: 'heading', text: '4. Ölçekleme (Germe ve Sıkıştırma)' },
      {
        type: 'paragraph',
        text: '$c > 0$ sabit sayısı çıktıyı çarpıyorsa grafik düşeyde esner: $y = c \\cdot f(x)$ eğrisinde $(a, b) \\mapsto (a, cb)$ olur ($c > 1$ için dikey germe, $0 < c < 1$ için dikey sıkıştırma). $c < 0$ ise önce $|c|$ ile ölçeklenir sonra $x$-eksenine göre yansıtılır.',
      },
      {
        type: 'paragraph',
        text: 'Sayı girdiyi çarpıyorsa yine telafi etkisi devreye girer: $y = f(cx)$ ($c > 0$) eğrisinde aynı çıktıyı almak için $cx = a \\implies x = \\frac{a}{c}$ gerekir. Dolayısıyla $(a, b) \\mapsto (a/c, b)$ olur; yani $c > 1$ grafiği yatayda **$c$ kat sıkıştırır** (daha hızlı titreşen bir dalga gibi), $0 < c < 1$ ise yatayda **genişletir**.',
      },
      { type: 'heading', text: '5. Mutlak Değer Katlama Kuralları: |f(x)|, f(|x|) ve |f(|x|)|' },
      {
        type: 'paragraph',
        text: 'Özel bir görsel kısayol grubu mutlak değerle yapılan katlamalardır. Bunları iki farklı soru sorarak kolayca ayırabilirsin:',
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Mutlak Değer Grafik Dönüşümleri',
        body: [
          '**$y = |f(x)|$ (çıktıyı katla):** $x$-ekseninin üstünde kalan parçalar ($f(x) \\ge 0$) aynen korunur; altında kalan parçalar ($f(x) < 0$) $x$-eksenine göre yukarı katlanır.',
          '**$y = f(|x|)$ (girdiyi aynala):** $f(|-x|) = f(|x|)$ olduğundan oluşan grafik daima çifttir. $y$-ekseninin solundaki kısım tamamen silinir, sağdaki kısım ($x \\ge 0$) aynen tutulup $y$-eksenine göre sol tarafa yansıtılır.',
          '**$y = |f(|x|)|$ (önce aynala, sonra katla):** Sıra önemlidir! Önce $y = f(|x|)$ çizilir (sol silinir, sağ sola yansıtılır), ardından elde edilen grafiğin $x$-ekseni altında kalan parçaları yukarı katlanır.',
        ],
      },
      {
        type: 'diagram',
        diagramId: 'graph-transforms',
        caption: 'Öteleme, yansıtma, ölçekleme ve mutlak değer katlama dönüşümlerinin bir ana eğri üzerindeki etkisi',
      },
      {
        type: 'table',
        headers: ['Yeni Denklem', 'Nokta Dönüşümü', 'Geometrik Etki'],
        rows: [
          ['$y = f(x) + k$', '$(a, b) \\mapsto (a, b + k)$', '$k > 0$: $k$ birim yukarı; $k < 0$: $|k|$ birim aşağı'],
          ['$y = f(x - p)$', '$(a, b) \\mapsto (a + p, b)$', '$p > 0$: $p$ birim sağa; $p < 0$: $|p|$ birim sola'],
          ['$y = -f(x)$', '$(a, b) \\mapsto (a, -b)$', '$x$-eksenine göre simetri'],
          ['$y = f(-x)$', '$(a, b) \\mapsto (-a, b)$', '$y$-eksenine göre simetri'],
          ['$y = f(2p - x)$', '$(a, b) \\mapsto (2p - a, b)$', '$x = p$ doğrusuna göre simetri'],
          ['$y = c\\,f(x)$ ($c > 0$)', '$(a, b) \\mapsto (a, cb)$', 'Düşeyde $c$ kat ölçekleme'],
          ['$y = f(cx)$ ($c > 0$)', '$(a, b) \\mapsto (a/c, b)$', 'Yatayda $1/c$ kat ölçekleme'],
          ['$y = |f(x)|$', '$(a, b) \\mapsto (a, |b|)$', '$x$-ekseni altını yukarı katlama'],
          ['$y = f(|x|)$', '$x \\ge 0$ korunur ve aynalanır', 'Sol tarafı silip sağı $y$-eksenine yansıtma'],
        ],
        caption: 'Pratik grafik çizim dönüşümlerinin özet tablosu',
      },
      { type: 'heading', text: '6. Birden Fazla Dönüşümü Doğru Sırada Uygulamak' },
      {
        type: 'paragraph',
        text: 'Bir ifade hem yatay ölçekleme hem yatay öteleme içeriyorsa sıra sonucu değiştirir. Örneğin $y = f(2x - 6)$ için önce parantezi $f(2(x - 3))$ şeklinde yazmak en güvenli yoldur: $x$ e yakın işlem en son görünür ama etki sırası şöyledir — dış dönüşümleri (ölçekleme, yansıtma, dikey kaydırma) soldan sağa, iç dönüşümlerde ise **ya** önce kaydırıp ($f(x - 6)$) sonra $2$ kat sıkıştırırsın ($f(2x - 6)$), **ya da** $f(2(x - 3))$ yazıp önce sıkıştırır ($f(2x)$) sonra $3$ birim sağa kaydırırsın. Her zaman bir test noktasıyla kontrol etmek en garantili yoldur.',
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Yatay Kaydırma ve Yansıtma Karışıklığı',
        body: [
          '$y = f(4 - x)$ elde etmek için önce $4$ birim sağa kaydırıp sonra $y$-eksenine göre yansıtırsan $f(-x - 4)$ bulursun, $f(4 - x)$ değil! Doğru yol: $f(4 - x) = f(-(x - 4))$ olduğundan önce $y$-eksenine göre yansıt ($f(-x)$), sonra $4$ birim sağa kaydır; ya da doğrudan $x = 2$ doğrusuna göre yansıt.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t3-ex1',
        title: 'Bir Noktayı Dört Farklı Dönüşümden Geçirmek',
        problem: String.raw`$A(2, 6)$ noktası $y = f(x)$ grafiği üzerinde bulunduğuna göre, aşağıdaki grafiklerin her birinde $A$ nın karşılık geldiği noktayı bulunuz: (a) $y = f(x - 3) + 1$, (b) $y = -2f(x)$, (c) $y = f(2x)$, (d) $y = f(6 - x)$.`,
        steps: [
          String.raw`**(a) $y = f(x - 3) + 1$:** $x - 3 = 2 \implies x = 5$ ($3$ birim sağa) ve $y = 6 + 1 = 7$ ($1$ birim yukarı). Yeni nokta $(5, 7)$.`,
          String.raw`**(b) $y = -2f(x)$:** Girdi değişmez ($x = 2$), çıktı $-2$ ile çarpılır: $y = -2(6) = -12$. Yeni nokta $(2, -12)$.`,
          String.raw`**(c) $y = f(2x)$:** Parantez içi $2$ olmalı: $2x = 2 \implies x = 1$ (yatayda $2$ kat sıkışma), çıktı $y = 6$ kalır. Yeni nokta $(1, 6)$.`,
          String.raw`**(d) $y = f(6 - x)$:** $2p = 6 \implies p = 3$, yani $x = 3$ doğrusuna göre yansıtma. $x = 2(3) - 2 = 4$, $y = 6$. Kontrol: $f(6 - 4) = f(2) = 6$. Yeni nokta $(4, 6)$.`,
        ],
        finalAnswer: String.raw`(a) $(5, 7)$, (b) $(2, -12)$, (c) $(1, 6)$, (d) $(4, 6)$`,
      },
      {
        id: 'ch1-t3-ex2',
        title: 'Parabolün Adım Adım Dönüşümle İncelenmesi',
        problem: String.raw`$g(x) = -2(x + 1)^2 + 6$ grafiğinin $f(x) = x^2$ ana eğrisinden hangi dönüşümlerle elde edildiğini açıklayıp tepe noktası ve eksen kesişimlerini bulunuz.`,
        steps: [
          String.raw`**Adım 1 (Yatay öteleme):** $y = x^2 \to y = (x + 1)^2$: $1$ birim sola kaydırılır. Tepe $(0, 0) \to (-1, 0)$.`,
          String.raw`**Adım 2 (Düşey ölçekleme ve yansıtma):** $y = 2(x + 1)^2$ ile $2$ kat dikey germe, ardından $y = -2(x + 1)^2$ ile $x$-eksenine göre yansıtma (kollar aşağı döner). Tepe $(-1, 0)$ da kalır.`,
          String.raw`**Adım 3 (Düşey öteleme):** $y = -2(x + 1)^2 + 6$ ile $6$ birim yukarı kaydırılır. Tepe noktası $(-1, 6)$ olur.`,
          String.raw`**Adım 4 (Eksen kesişimleri):** $y$-kesişimi için $x = 0 \implies g(0) = -2(1) + 6 = 4$, yani $(0, 4)$. $x$-kesişimleri için $-2(x + 1)^2 + 6 = 0 \implies (x + 1)^2 = 3 \implies x = -1 \pm \sqrt{3}$.`,
        ],
        finalAnswer: String.raw`Tepe $(-1, 6)$, $y$-kesişimi $(0, 4)$, $x$-kesişimleri $(-1 - \sqrt{3}, 0)$ ve $(-1 + \sqrt{3}, 0)$`,
      },
      {
        id: 'ch1-t3-ex3',
        title: 'Bir Parabol İçin |f(x)|, f(|x|) ve |f(|x|)| Karşılaştırması',
        problem: String.raw`$f(x) = x^2 - 4x + 3$ fonksiyonu için $y = |f(x)|$, $y = f(|x|)$ ve $y = |f(|x|)|$ eğrilerinin köklerini, tepe/köşe noktalarını ve $y$-kesişimlerini belirleyiniz.`,
        steps: [
          String.raw`**Adım 1 (Ana eğri):** $f(x) = (x - 1)(x - 3)$ olduğundan kökler $1$ ve $3$, $y$-kesişimi $(0, 3)$, tepe noktası $x_0 = \frac{4}{2} = 2$, $f(2) = -1 \implies (2, -1)$.`,
          String.raw`**Adım 2 ($y = |f(x)|$):** $(1, 3)$ aralığında grafik $x$-ekseninin altında olduğundan yukarı katlanır. Kökler $1, 3$; $y$-kesişimi $(0, 3)$; eski dip $(2, -1)$ noktası $(2, 1)$ yerel tepesine döner.`,
          String.raw`**Adım 3 ($y = f(|x|)$):** $x \ge 0$ parçası korunur (kökler $1, 3$; tepe $(2, -1)$; $y$-kesişimi $(0, 3)$). Sol kısım silinip sağ parça $y$-eksenine göre yansıtılır; böylece $-1$ ve $-3$ kökleri ile $(-2, -1)$ ikinci dip noktası eklenir.`,
          String.raw`**Adım 4 ($y = |f(|x|)|$):** Az önceki $f(|x|)$ grafiğinde $x$-ekseni altında kalan $(-3, -1)$ ve $(1, 3)$ çukurları yukarı katlanır. Kökler $\pm 1, \pm 3$; iki yerel tepe $(\pm 2, 1)$; $y$-kesişimi $(0, 3)$.`,
        ],
        finalAnswer: String.raw`$|f(x)|$: kök $1, 3$, tepe $(2, 1)$; $f(|x|)$: kök $\pm 1, \pm 3$, dipler $(\pm 2, -1)$; $|f(|x|)|$: kök $\pm 1, \pm 3$, tepeler $(\pm 2, 1)$`,
      },
      {
        id: 'ch1-t3-ex4',
        title: 'x = p Doğrusuna Göre Yansıtma: y = f(4 - x)',
        problem: String.raw`$f(x) = x^2 - 2x$ eğrisinden yararlanarak $y = f(4 - x)$ eğrisinin geometrik dönüşümünü, köklerini ve tepe noktasını belirleyip cebirsel olarak doğrulayınız.`,
        steps: [
          String.raw`**Adım 1 (Simetri doğrusu):** $f(2p - x) = f(4 - x)$ eşitliğinden $2p = 4 \implies p = 2$ bulunur. Yani grafik $x = 2$ düşey doğrusuna göre yansıtılacaktır.`,
          String.raw`**Adım 2 (Ana eğrinin önemli noktaları):** $f(x) = x(x - 2)$ olduğundan kökler $0$ ve $2$, tepe noktası $(1, -1)$.`,
          String.raw`**Adım 3 (Noktaları yansıtma):** $(a, b) \mapsto (4 - a, b)$ kuralıyla $(0, 0) \mapsto (4, 0)$, $(2, 0) \mapsto (2, 0)$ (simetri doğrusu üzerinde olduğundan sabit kalır!) ve $(1, -1) \mapsto (3, -1)$.`,
          String.raw`**Adım 4 (Cebirsel doğrulama):** $f(4 - x) = (4 - x)^2 - 2(4 - x) = (4 - x)(4 - x - 2) = (4 - x)(2 - x) = (x - 2)(x - 4)$. Gerçekten kökler $2, 4$ ve tepe $(3, -1)$ dir.`,
        ],
        finalAnswer: String.raw`$x = 2$ doğrusuna göre simetrik parabol; kökler $2$ ve $4$, tepe $(3, -1)$`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t3-q1',
        difficulty: 'Temel',
        prompt: String.raw`$P(4, -3)$ noktası $y = f(x)$ eğrisi üzerindeyse $y = 2f(x + 1) - 5$ eğrisi üzerindeki karşılık gelen noktayı bulunuz.`,
        hint: String.raw`Parantez içini $4$ e eşitleyerek yeni $x$ i bul.`,
        answer: String.raw`$(3, -11)$`,
        steps: [
          String.raw`$x + 1 = 4 \implies x = 3$ ($1$ birim sola kayma).`,
          String.raw`Çıktı için $y = 2f(4) - 5 = 2(-3) - 5 = -6 - 5 = -11$.`,
          String.raw`Karşılık gelen nokta $(3, -11)$ dir.`,
        ],
      },
      {
        id: 'ch1-t3-q2',
        difficulty: 'Orta',
        prompt: String.raw`$y = f(2 - x)$ eğrisinin $y = f(x)$ ten hem tek bir doğruya göre yansıtma hem de yansıtma + öteleme ile nasıl elde edileceğini açıklayıp $P(5, 1)$ noktası üzerinde doğrulayınız.`,
        hint: String.raw`$2p = 2$ ve $f(-(x - 2))$ yazımlarını kullan.`,
        answer: String.raw`$x = 1$ doğrusuna göre simetri; $P(5, 1) \mapsto (-3, 1)$`,
        steps: [
          String.raw`Tek yansıtma: $2p = 2 \implies p = 1$ olduğundan $x = 1$ doğrusuna göre yansıtılır. $(5, 1) \mapsto (2 - 5, 1) = (-3, 1)$.`,
          String.raw`İki adımlı yol: $f(2 - x) = f(-(x - 2))$ yazarsak önce $y$-eksenine göre yansıtma ($f(-x)$: $(5, 1) \mapsto (-5, 1)$), ardından $2$ birim sağa kaydırma ($f(-(x - 2))$: $(-5, 1) \mapsto (-3, 1)$).`,
          String.raw`İki yol da aynı $(-3, 1)$ noktasını verir.`,
        ],
      },
      {
        id: 'ch1-t3-q3',
        difficulty: 'Orta',
        prompt: String.raw`$f(x) = x^2 - 2x - 3$ için $g(x) = |f(x)|$ ve $h(x) = f(|x|)$ fonksiyonlarının köklerini, tepe/köşe noktalarını ve görüntü kümelerini bulunuz.`,
        hint: String.raw`$f(x) = (x - 3)(x + 1)$ çarpanlarına ayrılır.`,
        answer: String.raw`$g$: kök $-1, 3$, yerel tepe $(1, 4)$, görüntü $[0, \infty)$; $h$: kök $\pm 3$, dipler $(\pm 1, -4)$, görüntü $[-4, \infty)$`,
        steps: [
          String.raw`Ana eğri $f(x) = (x - 3)(x + 1)$: kökler $-1, 3$; tepe $(1, -4)$; $y$-kesişimi $(0, -3)$.`,
          String.raw`$g(x) = |f(x)|$: $(-1, 3)$ aralığı yukarı katlanır. Kökler $-1, 3$; $(1, -4)$ noktası $(1, 4)$ yerel tepesine döner; görüntü kümesi $[0, \infty)$.`,
          String.raw`$h(x) = f(|x|)$: $x \ge 0$ parçası korunup (kök $3$, dip $(1, -4)$, $y$-kesişimi $(0, -3)$) $y$-eksenine yansıtılır. Kökler $-3$ ve $3$, iki dip $(-1, -4)$ ve $(1, -4)$; görüntü kümesi $[-4, \infty)$.`,
        ],
      },
      {
        id: 'ch1-t3-q4',
        difficulty: 'İleri',
        prompt: String.raw`$y = |2x - 4| - 3$ fonksiyonunun $y = |x|$ ten hangi dönüşümlerle elde edildiğini ve eksen kesişimlerini bulunuz; ayrıca $y = f(2x + 4)$ için kaydırma ve yatay sıkıştırma sırasının nasıl kurulacağını açıklayınız.`,
        hint: String.raw`$|2x - 4| = 2|x - 2|$ yaz; $f(2x + 4) = f(2(x + 2))$ ile karşılaştır.`,
        answer: String.raw`Köşe $(2, -3)$, $x$-kesişimleri $\frac{1}{2}$ ve $\frac{7}{2}$, $y$-kesişimi $(0, 1)$; önce $4$ sola sonra $2$ kat sıkıştır (veya önce $2$ kat sıkıştır sonra $2$ sola)`,
        steps: [
          String.raw`$y = |2(x - 2)| - 3 = 2|x - 2| - 3$: $y = |x|$ grafiği $2$ birim sağa kaydırılır, dikeyde $2$ kat gerilir ve $3$ birim aşağı kaydırılır.`,
          String.raw`Köşe $(2, -3)$; $y$-kesişimi $y = 2(2) - 3 = 1 \implies (0, 1)$; $x$-kesişimleri $2|x - 2| = 3 \implies |x - 2| = \frac{3}{2} \implies x = \frac{1}{2}$ veya $x = \frac{7}{2}$.`,
          String.raw`$y = f(2x + 4)$ için iki geçerli sıra vardır: (1) önce $4$ birim sola kaydır ($f(x + 4)$), sonra $x$ yerine $2x$ yazıp yatayda $2$ kat sıkıştır ($f(2x + 4)$); (2) $f(2(x + 2))$ yazarak önce yatayda $2$ kat sıkıştır ($f(2x)$), sonra $2$ birim sola kaydır.`,
        ],
      },
    ],
  },

  {
    id: 'ch1-t4',
    chapterId: 'ch1',
    number: '1.4',
    title: 'Trigonometrik Fonksiyonlar',
    shortSummary:
      'Radyan, birim çember, temel fonksiyonlar, grafikler, toplam-fark ve yarım açı özdeşlikleri.',
    pdfPages: 'Kitap s. 54–63',
    blocks: [
      { type: 'heading', text: '1. Dereceden Radyana: Kalkülüs Neden Radyanı Seçer?' },
      {
        type: 'paragraph',
        text: 'Bir çemberi $360$ eşit parçaya bölmek tarihsel bir gelenektir; doğanın $360$ sayısına özel bir ilgisi yoktur. **Radyan** ise açıyı doğrudan geometriyle, yani yarıçapı $1$ olan birim çemberde gördüğü yay uzunluğuyla ölçer. Birim çemberin tüm çevresi $2\\pi$ olduğundan $360^\\circ = 2\\pi$ radyan ve $180^\\circ = \\pi$ radyan olur. Yarıçapı $r$ olan herhangi bir çemberde benzerlikten yay uzunluğu formülü hiçbir sabit katsayı taşımadan çıkar:',
      },
      {
        type: 'formula',
        latex: String.raw`s = r\theta \qquad (\theta \text{ radyan}), \qquad \theta_{\text{rad}} = \theta_{\text{deg}} \cdot \frac{\pi}{180^\circ}`,
        caption: 'Yay uzunluğu ve derece-radyan dönüşüm bağıntısı',
      },
      {
        type: 'paragraph',
        text: 'İleride Bölüm 2 ve 3 te $\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$ ve $(\\sin x)\' = \\cos x$ gibi temiz kuralları göreceğiz; bunların hepsi açının radyan cinsinden ölçülmesi sayesinde sade kalır (derece kullansaydık her türevde $\\frac{\\pi}{180}$ çarpanı çıkardı).',
      },
      {
        type: 'table',
        headers: ['Derece', '$0^\\circ$', '$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$', '$120^\\circ$', '$135^\\circ$', '$150^\\circ$', '$180^\\circ$', '$270^\\circ$', '$360^\\circ$'],
        rows: [
          ['Radyan', '$0$', '$\\frac{\\pi}{6}$', '$\\frac{\\pi}{4}$', '$\\frac{\\pi}{3}$', '$\\frac{\\pi}{2}$', '$\\frac{2\\pi}{3}$', '$\\frac{3\\pi}{4}$', '$\\frac{5\\pi}{6}$', '$\\pi$', '$\\frac{3\\pi}{2}$', '$2\\pi$'],
        ],
        caption: 'Sık kullanılan açıların derece ve radyan karşılıkları',
      },
      { type: 'heading', text: '2. Birim Çember, Altı Fonksiyon ve İşaretler' },
      {
        type: 'paragraph',
        text: 'Orijin merkezli ve yarıçapı $1$ olan birim çemberde, pozitif $x$-ekseninden saat yönünün tersine $\\theta$ açısı yapılarak ulaşılan nokta $P(x, y)$ olsun. Bu noktanın apsisine $\\cos\\theta$, ordinatına $\\sin\\theta$ deriz. Dik üçgenle bağlantı benzerlikten gelir: hipotenüsü $r$ olan benzer üçgende $\\sin\\theta = \\frac{\\text{karşı}}{\\text{hipotenüs}}$ ve $\\cos\\theta = \\frac{\\text{komşu}}{\\text{hipotenüs}}$ olur.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Altı Trigonometrik Fonksiyon',
        body: [
          'Her $\\theta \\in \\mathbb{R}$ için $-1 \\le \\cos\\theta \\le 1$ ve $-1 \\le \\sin\\theta \\le 1$ sağlanır. Diğer dört fonksiyon bu ikisinden tanımlanır (paydaların sıfır olmadığı yerlerde):',
        ],
        latex: String.raw`\tan\theta = \frac{\sin\theta}{\cos\theta}, \quad \cot\theta = \frac{\cos\theta}{\sin\theta}, \quad \sec\theta = \frac{1}{\cos\theta}, \quad \csc\theta = \frac{1}{\sin\theta}`,
      },
      {
        type: 'diagram',
        diagramId: 'unit-circle-trig',
        caption: 'Birim çemberde (cos θ, sin θ) koordinatları, Pisagor dik üçgeni ve bölgelerdeki işaretler',
      },
      {
        type: 'paragraph',
        text: 'Birim çemberin dört bölgesindeki işaretler tamamen $(x, y) = (\\cos\\theta, \\sin\\theta)$ koordinatlarının işaretleridir: I. bölgede ($0 < \\theta < \\pi/2$) ikisi de pozitif; II. bölgede ($\\pi/2 < \\theta < \\pi$) $\\cos < 0, \\sin > 0$; III. bölgede ($\\pi < \\theta < 3\\pi/2$) ikisi de negatif; IV. bölgede ($3\\pi/2 < \\theta < 2\\pi$) $\\cos > 0, \\sin < 0$. Özel açıları ezberlemek yerine kenarı $2$ olan eşkenar üçgenin yüksekliği ($\\sqrt{3}$) ile dik kenarları $1$ olan ikizkenar dik üçgeni ($\\sqrt{2}$) aklında tutmak yeterlidir.',
      },
      {
        type: 'table',
        headers: ['$\\theta$', '$0$', '$\\frac{\\pi}{6}$', '$\\frac{\\pi}{4}$', '$\\frac{\\pi}{3}$', '$\\frac{\\pi}{2}$', '$\\frac{2\\pi}{3}$', '$\\frac{3\\pi}{4}$', '$\\frac{5\\pi}{6}$', '$\\pi$'],
        rows: [
          ['$\\sin\\theta$', '$0$', '$\\frac{1}{2}$', '$\\frac{\\sqrt{2}}{2}$', '$\\frac{\\sqrt{3}}{2}$', '$1$', '$\\frac{\\sqrt{3}}{2}$', '$\\frac{\\sqrt{2}}{2}$', '$\\frac{1}{2}$', '$0$'],
          ['$\\cos\\theta$', '$1$', '$\\frac{\\sqrt{3}}{2}$', '$\\frac{\\sqrt{2}}{2}$', '$\\frac{1}{2}$', '$0$', '$-\\frac{1}{2}$', '$-\\frac{\\sqrt{2}}{2}$', '$-\\frac{\\sqrt{3}}{2}$', '$-1$'],
          ['$\\tan\\theta$', '$0$', '$\\frac{1}{\\sqrt{3}}$', '$1$', '$\\sqrt{3}$', 'tanımsız', '$-\\sqrt{3}$', '$-1$', '$-\\frac{1}{\\sqrt{3}}$', '$0$'],
          ['$\\cot\\theta$', 'tanımsız', '$\\sqrt{3}$', '$1$', '$\\frac{1}{\\sqrt{3}}$', '$0$', '$-\\frac{1}{\\sqrt{3}}$', '$-1$', '$-\\sqrt{3}$', 'tanımsız'],
        ],
        caption: 'Temel özel açıların trigonometrik değerleri',
      },
      { type: 'heading', text: '3. Pisagor Özdeşliği ve Tek-Çift Simetrisi' },
      {
        type: 'paragraph',
        text: '$P(\\cos\\theta, \\sin\\theta)$ noktası $x^2 + y^2 = 1$ birim çemberi üzerinde yer aldığından doğrudan temel özdeşlik çıkar. Ayrıca $-\\theta$ açısının noktası $P\'$ tam olarak $P$ nin $x$-eksenine göre simetriğidir: yani apsisi aynı kalır, ordinatı işaret değiştirir.',
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\cos^2\theta + \sin^2\theta &= 1 \\
1 + \tan^2\theta &= \sec^2\theta \quad (\cos\theta \neq 0) \\
1 + \cot^2\theta &= \csc^2\theta \quad (\sin\theta \neq 0) \\
\cos(-\theta) &= \cos\theta \text{ (çift)}, \qquad \sin(-\theta) = -\sin\theta \text{ (tek)}
\end{aligned}`,
        caption: 'Pisagor özdeşlikleri ve parite (tek/çift) ilişkileri',
      },
      { type: 'heading', text: '4. Toplam-Fark Özdeşliklerinin Adım Adım İspatı' },
      {
        type: 'paragraph',
        text: 'Trigonometrik özdeşliklerin büyük kısmı tek bir ana formülden türer: $\\cos(\\theta - \\gamma) = \\cos\\theta\\cos\\gamma + \\sin\\theta\\sin\\gamma$. Birim çemberde $A(\\cos\\gamma, \\sin\\gamma)$, $B(\\cos\\theta, \\sin\\theta)$ ve açıyı $\\gamma$ kadar geriye döndürerek elde edilen $C(1, 0)$, $D(\\cos(\\theta - \\gamma), \\sin(\\theta - \\gamma))$ noktalarını düşün. $|AB|$ ve $|CD|$ kirişleri aynı $\\theta - \\gamma$ merkez açısını gördüğünden uzunlukları eşittir. Karelerini eşitlersek:',
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
|AB|^2 &= (\cos\theta - \cos\gamma)^2 + (\sin\theta - \sin\gamma)^2 = 2 - 2(\cos\theta\cos\gamma + \sin\theta\sin\gamma) \\
|CD|^2 &= (\cos(\theta - \gamma) - 1)^2 + \sin^2(\theta - \gamma) = 2 - 2\cos(\theta - \gamma) \\
|AB|^2 = |CD|^2 &\implies \cos(\theta - \gamma) = \cos\theta\cos\gamma + \sin\theta\sin\gamma
\end{aligned}`,
        caption: 'Kiriş eşitliğiyle kosinüs fark formülünün birim çember ispatı',
      },
      {
        type: 'paragraph',
        text: 'Bu ana formülde $\\gamma$ yerine $-\\gamma$ yazıp $\\cos(-\\gamma) = \\cos\\gamma$, $\\sin(-\\gamma) = -\\sin\\gamma$ kullanınca $\\cos(\\theta + \\gamma)$ hemen çıkar. $\\sin(\\theta + \\gamma)$ içinse tümler açı ilişkisini $\\sin u = \\cos(\\frac{\\pi}{2} - u)$ uygularız: $\\sin(\\theta + \\gamma) = \\cos((\\frac{\\pi}{2} - \\theta) - \\gamma) = \\sin\\theta\\cos\\gamma + \\cos\\theta\\sin\\gamma$. Tanjant ise $\\sin / \\cos$ oranının pay ve paydası $\\cos\\theta\\cos\\gamma$ ya bölünerek elde edilir.',
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\cos(\theta \pm \gamma) &= \cos\theta\cos\gamma \mp \sin\theta\sin\gamma \\
\sin(\theta \pm \gamma) &= \sin\theta\cos\gamma \pm \cos\theta\sin\gamma \\
\tan(\theta \pm \gamma) &= \frac{\tan\theta \pm \tan\gamma}{1 \mp \tan\theta\tan\gamma}
\end{aligned}`,
        caption: 'Toplam ve fark formülleri (üst işaretler birlikte, alt işaretler birlikte okunur)',
      },
      { type: 'heading', text: '5. İki Kat, Yarım Açı, Çarpım-Toplam ve Dönüşüm Formülleri' },
      {
        type: 'paragraph',
        text: 'Toplam formüllerinde $\\gamma = \\theta$ koymak doğrudan iki kat açı formüllerini verir. $\\cos 2\\theta = 1 - 2\\sin^2\\theta$ ve $\\cos 2\\theta = 2\\cos^2\\theta - 1$ eşitliklerinde $2\\theta$ yerine $u$ yazıp kareli terimi yalnız bıraktığımızda da yarım açı (derece düşürme) formüllerine ulaşırız.',
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\sin 2\theta &= 2\sin\theta\cos\theta \\
\cos 2\theta &= \cos^2\theta - \sin^2\theta = 2\cos^2\theta - 1 = 1 - 2\sin^2\theta \\
\tan 2\theta &= \frac{2\tan\theta}{1 - \tan^2\theta} \\
\sin^2\theta &= \frac{1 - \cos 2\theta}{2}, \qquad \cos^2\theta = \frac{1 + \cos 2\theta}{2}
\end{aligned}`,
        caption: 'İki kat açı ve derece düşürme / yarım açı özdeşlikleri',
      },
      {
        type: 'paragraph',
        text: 'Toplam ve fark formüllerini alt alta toplayıp çıkarırsak **çarpımdan toplama** (product-to-sum) özdeşliklerini buluruz. Sonra $\\alpha + \\beta = p$ ve $\\alpha - \\beta = q$ ($\alpha = \\frac{p+q}{2}$, $\\beta = \\frac{p-q}{2}$) dönüşümü yapınca **toplamdan çarpıma** (sum-to-product) formülleri çıkar:',
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\sin\alpha\sin\beta &= -\frac{1}{2}\big[\cos(\alpha + \beta) - \cos(\alpha - \beta)\big] \\
\sin\alpha\cos\beta &= \frac{1}{2}\big[\sin(\alpha + \beta) + \sin(\alpha - \beta)\big] \\
\cos\alpha\cos\beta &= \frac{1}{2}\big[\cos(\alpha + \beta) + \cos(\alpha - \beta)\big] \\[4pt]
\sin p + \sin q &= 2\sin\frac{p+q}{2}\cos\frac{p-q}{2}, \qquad \sin p - \sin q = 2\cos\frac{p+q}{2}\sin\frac{p-q}{2} \\
\cos p + \cos q &= 2\cos\frac{p+q}{2}\cos\frac{p-q}{2}, \qquad \cos p - \cos q = -2\sin\frac{p+q}{2}\sin\frac{p-q}{2}
\end{aligned}`,
        caption: 'Çarpımdan toplama ve toplamdan çarpıma özdeşlikleri',
      },
      { type: 'heading', text: '6. Periyodiklik ve Trigonometrik Fonksiyonların Grafikleri' },
      {
        type: 'paragraph',
        text: 'Birim çemberde $2\\pi$ lik tam bir tur bizi aynı noktaya döndürdüğü için $\\sin(x + 2\\pi) = \\sin x$ ve $\\cos(x + 2\\pi) = \\cos x$ dir. Tanjant ve kotanjantta ise yarım tur ($\\pi$) boyunca iki koordinat aynı anda işaret değiştirdiğinden oran değişmez: $\\tan(x + \\pi) = \\frac{-\\sin x}{-\\cos x} = \\tan x$. Bu yüzden $\\tan$ ve $\\cot$ in esas periyodu $\\pi$ dir. Ayrıca $\\sin(x + \\frac{\\pi}{2}) = \\cos x$ olduğundan kosinüs grafiği, sinüs grafiğinin $\\frac{\\pi}{2}$ birim sola kaydırılmış halidir.',
      },
      {
        type: 'table',
        headers: ['Fonksiyon', 'Tanım Kümesi ($k \\in \\mathbb{Z}$)', 'Görüntü Kümesi', 'Esas Periyot', 'Tek / Çift'],
        rows: [
          ['$\\sin x$', '$\\mathbb{R}$', '$[-1, 1]$', '$2\\pi$', 'Tek'],
          ['$\\cos x$', '$\\mathbb{R}$', '$[-1, 1]$', '$2\\pi$', 'Çift'],
          ['$\\tan x$', '$\\mathbb{R} \\setminus \\{(2k+1)\\frac{\\pi}{2}\\}$', '$\\mathbb{R}$', '$\\pi$', 'Tek'],
          ['$\\cot x$', '$\\mathbb{R} \\setminus \\{k\\pi\\}$', '$\\mathbb{R}$', '$\\pi$', 'Tek'],
          ['$\\sec x$', '$\\mathbb{R} \\setminus \\{(2k+1)\\frac{\\pi}{2}\\}$', '$(-\\infty, -1] \\cup [1, \\infty)$', '$2\\pi$', 'Çift'],
          ['$\\csc x$', '$\\mathbb{R} \\setminus \\{k\\pi\\}$', '$(-\\infty, -1] \\cup [1, \\infty)$', '$2\\pi$', 'Tek'],
        ],
        caption: 'Altı trigonometrik fonksiyonun tanım kümesi, görüntüsü, periyodu ve paritesi',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Esas Periyot Kuralları (Teorem 1.1)',
        body: [
          '$m$ pozitif bir tam sayı ve $a, b \\in \\mathbb{R}$ ($a \\neq 0$) olmak üzere:',
        ],
        latex: String.raw`\begin{aligned}
&\sin^{2m-1}(ax + b),\ \cos^{2m-1}(ax + b) \quad \Longrightarrow \quad T = \frac{2\pi}{|a|} \\
&\sin^{2m}(ax + b),\ \cos^{2m}(ax + b) \quad \Longrightarrow \quad T = \frac{\pi}{|a|} \\
&\tan^m(ax + b),\ \cot^m(ax + b) \quad \Longrightarrow \quad T = \frac{\pi}{|a|}
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Periyodik Fonksiyonların Toplamında Tuzak (Sonuç 1.1)',
        body: [
          '$f$ ve $g$ nin ortak bir periyodu $T$ ise $f + g$ nin de bir periyodu $T$ dir; ancak $T$ **esas periyot olmayabilir**! Örneğin $\\sin^4 x$ ve $\\cos^4 x$ in ayrı ayrı esas periyodu $\\pi$ iken toplamları $\\sin^4 x + \\cos^4 x = \\frac{3}{4} + \\frac{1}{4}\\cos 4x$ in esas periyodu $\\frac{\\pi}{2}$ dir. Hatta $\\sin^2 x + \\cos^2 x = 1$ sabit fonksiyonunun her pozitif sayı periyodu olduğundan esas periyodu hiç yoktur.',
        ],
      },
      { type: 'heading', text: '7. Sinüs ve Kosinüs Teoremleri' },
      {
        type: 'paragraph',
        text: 'Dik üçgen dışındaki genel bir $ABC$ üçgeninde kenar ve açı ilişkilerini çözerken Pisagor teoreminin genellemesi olan Kosinüs Teoremi ile çevrel çember çapına bağlanan Sinüs Teoremi kullanılır.',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Sinüs ve Kosinüs Teoremleri (Teorem 1.2 ve 1.3)',
        body: [
          'Bir $ABC$ üçgeninde kenar uzunlukları $a = |BC|$, $b = |AC|$, $c = |AB|$ ve çevrel çemberin yarıçapı $R$ olsun:',
        ],
        latex: String.raw`\begin{aligned}
\text{Sinüs Teoremi:}\quad &\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R \\[4pt]
\text{Kosinüs Teoremi:}\quad &a^2 = b^2 + c^2 - 2bc\cos A \\
&b^2 = a^2 + c^2 - 2ac\cos B \\
&c^2 = a^2 + b^2 - 2ab\cos C
\end{aligned}`,
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t4-ex1',
        title: 'Radyan Dönüşümü, Yay Uzunluğu ve Özel Değerler',
        problem: String.raw`(a) $210^\circ$ yi radyana, $\frac{5\pi}{12}$ radyanı dereceye çeviriniz. (b) Yarıçapı $8$ br olan çemberde $\frac{3\pi}{4}$ radyanlık merkez açının gördüğü yayın uzunluğunu bulunuz. (c) $\sin\!\left(\frac{11\pi}{6}\right) + \cos\!\left(\frac{4\pi}{3}\right) + \tan\!\left(-\frac{\pi}{4}\right)$ toplamını hesaplayınız.`,
        steps: [
          String.raw`**(a) Dönüşümler:** $210^\circ \cdot \frac{\pi}{180^\circ} = \frac{7\pi}{6}$. Ters yönde $\frac{5\pi}{12} \cdot \frac{180^\circ}{\pi} = 5 \cdot 15^\circ = 75^\circ$.`,
          String.raw`**(b) Yay uzunluğu:** $s = r\theta = 8 \cdot \frac{3\pi}{4} = 6\pi$ br.`,
          String.raw`**(c) İndirgeme ile özel değerler:** $\sin\!\left(\frac{11\pi}{6}\right) = \sin\!\left(2\pi - \frac{\pi}{6}\right) = -\sin\frac{\pi}{6} = -\frac{1}{2}$ (IV. bölge).`,
          String.raw`$\cos\!\left(\frac{4\pi}{3}\right) = \cos\!\left(\pi + \frac{\pi}{3}\right) = -\cos\frac{\pi}{3} = -\frac{1}{2}$ (III. bölge). $\tan\!\left(-\frac{\pi}{4}\right) = -\tan\frac{\pi}{4} = -1$ (tek fonksiyon). Toplam: $-\frac{1}{2} - \frac{1}{2} - 1 = -2$.`,
        ],
        finalAnswer: String.raw`(a) $\frac{7\pi}{6}$ ve $75^\circ$; (b) $6\pi$ br; (c) $-2$`,
      },
      {
        id: 'ch1-t4-ex2',
        title: 'Toplam-Fark Özdeşlikleri ve Bölge İşaretleri',
        problem: String.raw`$\cos 75^\circ$ değerini hesaplayınız. Ayrıca $\sin\alpha = \frac{3}{5}$ ($\frac{\pi}{2} < \alpha < \pi$) ve $\cos\beta = -\frac{5}{13}$ ($\pi < \beta < \frac{3\pi}{2}$) olduğuna göre $\sin(\alpha + \beta)$ yı bulunuz.`,
        steps: [
          String.raw`**Adım 1 ($\cos 75^\circ$):** $\cos(45^\circ + 30^\circ) = \cos 45^\circ\cos 30^\circ - \sin 45^\circ\sin 30^\circ = \frac{\sqrt{2}}{2} \cdot \frac{\sqrt{3}}{2} - \frac{\sqrt{2}}{2} \cdot \frac{1}{2} = \frac{\sqrt{6} - \sqrt{2}}{4}$.`,
          String.raw`**Adım 2 (Eksik oranları bulma):** $\alpha$ II. bölgede olduğundan $\cos\alpha < 0$: $\cos\alpha = -\sqrt{1 - \frac{9}{25}} = -\frac{4}{5}$. $\beta$ III. bölgede olduğundan $\sin\beta < 0$: $\sin\beta = -\sqrt{1 - \frac{25}{169}} = -\frac{12}{13}$.`,
          String.raw`**Adım 3 ($\sin(\alpha + \beta)$):** $\sin\alpha\cos\beta + \cos\alpha\sin\beta = \frac{3}{5}\!\left(-\frac{5}{13}\right) + \left(-\frac{4}{5}\right)\!\left(-\frac{12}{13}\right) = \frac{-15 + 48}{65} = \frac{33}{65}$.`,
        ],
        finalAnswer: String.raw`$\cos 75^\circ = \frac{\sqrt{6} - \sqrt{2}}{4}$, $\sin(\alpha + \beta) = \frac{33}{65}$`,
      },
      {
        id: 'ch1-t4-ex3',
        title: 'İki Kat ve Yarım Açı Uygulamaları',
        problem: String.raw`$\tan\theta = -\frac{3}{4}$ ve $\theta \in (\frac{\pi}{2}, \pi)$ olduğuna göre $\sin 2\theta$ ile $\cos 2\theta$ yı hesaplayınız; ayrıca $\cos\frac{\pi}{8}$ in tam değerini bulunuz.`,
        steps: [
          String.raw`**Adım 1 ($\sin\theta$ ve $\cos\theta$):** $3$-$4$-$5$ dik üçgeninde ve II. bölgede ($\sin > 0, \cos < 0$) $\sin\theta = \frac{3}{5}$ ve $\cos\theta = -\frac{4}{5}$ olur.`,
          String.raw`**Adım 2 (İki kat açı):** $\sin 2\theta = 2\sin\theta\cos\theta = 2\!\left(\frac{3}{5}\right)\!\left(-\frac{4}{5}\right) = -\frac{24}{25}$. $\cos 2\theta = \cos^2\theta - \sin^2\theta = \frac{16}{25} - \frac{9}{25} = \frac{7}{25}$. Sağlama: $(-24)^2 + 7^2 = 576 + 49 = 625 = 25^2$.`,
          String.raw`**Adım 3 ($\cos\frac{\pi}{8}$):** $\cos^2\frac{\pi}{8} = \frac{1 + \cos(\pi/4)}{2} = \frac{1 + \sqrt{2}/2}{2} = \frac{2 + \sqrt{2}}{4}$. $\frac{\pi}{8}$ I. bölgede pozitif olduğundan artı kök alınır: $\cos\frac{\pi}{8} = \frac{\sqrt{2 + \sqrt{2}}}{2}$.`,
        ],
        finalAnswer: String.raw`$\sin 2\theta = -\frac{24}{25}$, $\cos 2\theta = \frac{7}{25}$, $\cos\frac{\pi}{8} = \frac{\sqrt{2 + \sqrt{2}}}{2}$`,
      },
      {
        id: 'ch1-t4-ex4',
        title: 'Esas Periyot ve Gizli Küçülme: sin^4 x + cos^4 x',
        problem: String.raw`(a) $f(x) = 3\sin\!\left(4x - \frac{\pi}{3}\right)$, (b) $g(x) = \cos^2(3x)$, (c) $h(x) = \tan^3(2x + 1)$ ve (d) $k(x) = \sin^4 x + \cos^4 x$ fonksiyonlarının esas periyotlarını bulunuz.`,
        steps: [
          String.raw`**(a), (b), (c) Teorem 1.1 ile:** $T_f = \frac{2\pi}{|4|} = \frac{\pi}{2}$; $\cos^2$ çift kuvvet olduğundan $T_g = \frac{\pi}{|3|} = \frac{\pi}{3}$; tanjantın her pozitif tam sayı kuvvetinde $T_h = \frac{\pi}{|2|} = \frac{\pi}{2}$.`,
          String.raw`**(d) Cebirsel sadeleştirme:** $k(x) = (\sin^2 x + \cos^2 x)^2 - 2\sin^2 x\cos^2 x = 1 - \frac{1}{2}(2\sin x\cos x)^2 = 1 - \frac{1}{2}\sin^2(2x)$.`,
          String.raw`**Derece düşürme:** $\sin^2(2x) = \frac{1 - \cos 4x}{2}$ yazılırsa $k(x) = 1 - \frac{1 - \cos 4x}{4} = \frac{3}{4} + \frac{1}{4}\cos 4x$ elde edilir.`,
          String.raw`**Esas periyot:** Sabit terim ve katsayı periyodu etkilemez; $\cos 4x$ in esas periyodu $\frac{2\pi}{4} = \frac{\pi}{2}$ dir (tek tek terimlerin periyodu $\pi$ olmasına rağmen yarısına düştü!).`,
        ],
        finalAnswer: String.raw`$T_f = \frac{\pi}{2}$, $T_g = \frac{\pi}{3}$, $T_h = \frac{\pi}{2}$, $T_k = \frac{\pi}{2}$`,
      },
      {
        id: 'ch1-t4-ex5',
        title: 'Toplamdan Çarpıma ve Sinüs-Kosinüs Teoremleri',
        problem: String.raw`(a) $\frac{\sin 5x + \sin x}{\cos 5x + \cos x}$ ifadesini sadeleştiriniz. (b) Bir $ABC$ üçgeninde $a = 4$, $b = 7$, $C = 60^\circ$ ise $c$ kaçtır? (c) Başka bir $ABC$ üçgeninde $A = 45^\circ$, $B = 75^\circ$, $c = 6$ ise $a$ kaçtır?`,
        steps: [
          String.raw`**(a) Toplamdan çarpıma:** Pay $2\sin\frac{5x+x}{2}\cos\frac{5x-x}{2} = 2\sin 3x\cos 2x$; payda $2\cos\frac{5x+x}{2}\cos\frac{5x-x}{2} = 2\cos 3x\cos 2x$. $\cos 2x \neq 0$ ve $\cos 3x \neq 0$ için sadeleştirme $\frac{\sin 3x}{\cos 3x} = \tan 3x$ verir.`,
          String.raw`**(b) Kosinüs Teoremi:** $c^2 = a^2 + b^2 - 2ab\cos 60^\circ = 16 + 49 - 2(4)(7)\!\left(\frac{1}{2}\right) = 65 - 28 = 37 \implies c = \sqrt{37}$.`,
          String.raw`**(c) Sinüs Teoremi:** Üçüncü açı $C = 180^\circ - (45^\circ + 75^\circ) = 60^\circ$. $\frac{a}{\sin 45^\circ} = \frac{6}{\sin 60^\circ} \implies a = \frac{6 \cdot (\sqrt{2}/2)}{\sqrt{3}/2} = \frac{6\sqrt{2}}{\sqrt{3}} = 2\sqrt{6}$.`,
        ],
        finalAnswer: String.raw`(a) $\tan 3x$; (b) $\sqrt{37}$; (c) $2\sqrt{6}$`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t4-q1',
        difficulty: 'Temel',
        prompt: String.raw`$225^\circ$ ve $-135^\circ$ açılarını radyana çeviriniz; $\cos\frac{5\pi}{6}$, $\sin\frac{4\pi}{3}$ ve $\tan\frac{7\pi}{4}$ değerlerini bulunuz.`,
        hint: String.raw`Bölgeleri belirleyip $\pi - \theta$, $\pi + \theta$, $2\pi - \theta$ indirgemelerini kullan.`,
        answer: String.raw`$\frac{5\pi}{4}$, $-\frac{3\pi}{4}$; değerler $-\frac{\sqrt{3}}{2}$, $-\frac{\sqrt{3}}{2}$, $-1$`,
        steps: [
          String.raw`$225^\circ \cdot \frac{\pi}{180^\circ} = \frac{5\pi}{4}$ ve $-135^\circ \cdot \frac{\pi}{180^\circ} = -\frac{3\pi}{4}$.`,
          String.raw`$\cos\frac{5\pi}{6} = \cos\!\left(\pi - \frac{\pi}{6}\right) = -\cos\frac{\pi}{6} = -\frac{\sqrt{3}}{2}$ (II. bölge).`,
          String.raw`$\sin\frac{4\pi}{3} = \sin\!\left(\pi + \frac{\pi}{3}\right) = -\sin\frac{\pi}{3} = -\frac{\sqrt{3}}{2}$ (III. bölge).`,
          String.raw`$\tan\frac{7\pi}{4} = \tan\!\left(2\pi - \frac{\pi}{4}\right) = -\tan\frac{\pi}{4} = -1$ (IV. bölge).`,
        ],
      },
      {
        id: 'ch1-t4-q2',
        difficulty: 'Temel',
        prompt: String.raw`$f(x) = \cos\!\left(\frac{x}{2} + 1\right)$, $g(x) = \sin^3(4x)$ ve $h(x) = \cot\!\left(3x - \frac{\pi}{6}\right)$ fonksiyonlarının esas periyotlarını bulunuz.`,
        hint: String.raw`Kuvvetin tek/çift olmasına ve $x$ in katsayısı $a$ nın mutlak değerine dikkat et.`,
        answer: String.raw`$T_f = 4\pi$, $T_g = \frac{\pi}{2}$, $T_h = \frac{\pi}{3}$`,
        steps: [
          String.raw`$f$ de $a = \frac{1}{2}$ ve kuvvet $1$ (tek): $T_f = \frac{2\pi}{1/2} = 4\pi$.`,
          String.raw`$g$ de $a = 4$ ve kuvvet $3$ (tek): $T_g = \frac{2\pi}{4} = \frac{\pi}{2}$.`,
          String.raw`$h$ de $a = 3$ ve $\cot$ un temel periyodu $\pi$: $T_h = \frac{\pi}{3}$.`,
        ],
      },
      {
        id: 'ch1-t4-q3',
        difficulty: 'Orta',
        prompt: String.raw`$\frac{1 - \cos 2x}{\sin 2x} = \tan x$ özdeşliğini doğrulayınız ve bu özdeşliği kullanarak $\tan 15^\circ$ nin tam değerini bulunuz.`,
        hint: String.raw`Payda $\cos 2x = 1 - 2\sin^2 x$ ve paydada $\sin 2x = 2\sin x\cos x$ yaz.`,
        answer: String.raw`$\tan 15^\circ = 2 - \sqrt{3}$`,
        steps: [
          String.raw`Sol taraf: $\frac{1 - (1 - 2\sin^2 x)}{2\sin x\cos x} = \frac{2\sin^2 x}{2\sin x\cos x} = \frac{\sin x}{\cos x} = \tan x$ ($\sin x \neq 0, \cos x \neq 0$).`,
          String.raw`$x = 15^\circ$ yerleştirirsek $2x = 30^\circ$ olur: $\tan 15^\circ = \frac{1 - \cos 30^\circ}{\sin 30^\circ} = \frac{1 - \sqrt{3}/2}{1/2} = 2 - \sqrt{3}$.`,
        ],
      },
      {
        id: 'ch1-t4-q4',
        difficulty: 'Orta',
        prompt: String.raw`$\cos x = -\frac{3}{5}$ ve $\pi < x < \frac{3\pi}{2}$ olduğuna göre $\sin x$, $\sin\frac{x}{2}$ ve $\cos\frac{x}{2}$ değerlerini bulunuz.`,
        hint: String.raw`Önce $\frac{x}{2}$ açısının hangi bölgede kaldığını bularak işaretleri belirle.`,
        answer: String.raw`$\sin x = -\frac{4}{5}$, $\sin\frac{x}{2} = \frac{2\sqrt{5}}{5}$, $\cos\frac{x}{2} = -\frac{\sqrt{5}}{5}$`,
        steps: [
          String.raw`$x$ III. bölgede olduğundan $\sin x < 0$: $\sin x = -\sqrt{1 - \frac{9}{25}} = -\frac{4}{5}$.`,
          String.raw`$\pi < x < \frac{3\pi}{2}$ eşitsizliğini $2$ ye bölersek $\frac{\pi}{2} < \frac{x}{2} < \frac{3\pi}{4}$ bulunur; yani $\frac{x}{2}$ II. bölgededir ($\sin\frac{x}{2} > 0$, $\cos\frac{x}{2} < 0$).`,
          String.raw`$\sin\frac{x}{2} = +\sqrt{\frac{1 - (-3/5)}{2}} = \sqrt{\frac{8}{10}} = \sqrt{\frac{4}{5}} = \frac{2\sqrt{5}}{5}$.`,
          String.raw`$\cos\frac{x}{2} = -\sqrt{\frac{1 + (-3/5)}{2}} = -\sqrt{\frac{2}{10}} = -\sqrt{\frac{1}{5}} = -\frac{\sqrt{5}}{5}$. Kontrol: $2\sin\frac{x}{2}\cos\frac{x}{2} = -\frac{4}{5} = \sin x$.`,
        ],
      },
      {
        id: 'ch1-t4-q5',
        difficulty: 'İleri',
        prompt: String.raw`$\cos 3x\cos x$ çarpımını toplam biçiminde yazınız ve $f(x) = \sin^6 x + \cos^6 x$ fonksiyonunun esas periyodunu bulunuz.`,
        hint: String.raw`$a^3 + b^3 = (a + b)^3 - 3ab(a + b)$ özdeşliğinde $a = \sin^2 x$, $b = \cos^2 x$ koy.`,
        answer: String.raw`$\frac{1}{2}(\cos 4x + \cos 2x)$; esas periyot $\frac{\pi}{2}$`,
        steps: [
          String.raw`Çarpımdan toplama: $\cos 3x\cos x = \frac{1}{2}[\cos(3x + x) + \cos(3x - x)] = \frac{1}{2}(\cos 4x + \cos 2x)$.`,
          String.raw`$a = \sin^2 x, b = \cos^2 x$ için $a + b = 1$ dir: $f(x) = 1^3 - 3\sin^2 x\cos^2 x(1) = 1 - \frac{3}{4}\sin^2(2x)$.`,
          String.raw`Derece düşürmeyle: $f(x) = 1 - \frac{3}{4} \cdot \frac{1 - \cos 4x}{2} = \frac{5}{8} + \frac{3}{8}\cos 4x$.`,
          String.raw`$\cos 4x$ in esas periyodu $\frac{2\pi}{4} = \frac{\pi}{2}$ olduğundan $f(x)$ in esas periyodu da $\frac{\pi}{2}$ dir. Kontrol: $f(0) = f(\pi/2) = 1$ ve $f(\pi/4) = \frac{1}{4}$.`,
        ],
      },
    ],
  },
];
