import type { TopicContent } from '../../types/curriculum';

export const CH03B_TOPICS: TopicContent[] = [
  // =========================================================================
  // 3.6 Logaritma Fonksiyonunun Türevi
  // =========================================================================
  {
    id: 'ch3-t6',
    chapterId: 'ch3',
    number: '3.6',
    title: 'Logaritma Fonksiyonunun Türevi',
    shortSummary: String.raw`$(\ln x)' = 1/x$ ispatı, $\log_a x$ türevi ve mutlak değerli logaritma kuralı.`,
    pdfPages: 'Kitap s. 133, 136',
    blocks: [
      {
        type: 'heading',
        text: 'Sezgi: Logaritma Neden Giderek Yavaşlar?',
      },
      {
        type: 'paragraph',
        text: String.raw`Doğal logaritma $y = \ln x$ eğrisi $x > 0$ için her zaman artandır; ancak $x$ büyüdükçe grafik yataylaşır. Örneğin $x$'i $1$'den $2$'ye iki katına çıkarmak $\ln x$'i $\ln 2 \approx 0{,}693$ kadar artırırken, $100$'den $101$'e geçmek yalnızca yaklaşık $0{,}01 = \frac{1}{100}$ kadar artırır. Bu gözlem bize türevin $x$ ile ters orantılı olacağını, yani $\frac{1}{x}$ gibi sade bir yapıya sahip olacağını sezdirir.`,
      },
      {
        type: 'heading',
        text: 'Limit Tanımından Türetme',
      },
      {
        type: 'paragraph',
        text: String.raw`Önce genel $f(x) = \log_a x$ ($a > 0$, $a \neq 1$, $x > 0$) fonksiyonunun türevini limit tanımından çıkaralım. Fark bölümünü logaritmanın bölüm özelliğiyle tek bir logaritma altında toplarız:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(\log_a x)' &= \lim_{h \to 0} \frac{\log_a(x + h) - \log_a x}{h} \\
&= \lim_{h \to 0} \frac{\log_a\!\left(\dfrac{x + h}{x}\right)}{h} = \lim_{h \to 0} \frac{1}{h} \log_a\!\left(1 + \frac{h}{x}\right)
\end{aligned}`,
        caption: 'Logaritma fark özelliğinin fark bölümüne uygulanması',
      },
      {
        type: 'paragraph',
        text: String.raw`Şimdi $t = \frac{h}{x}$ değişken dönüşümü yapalım. Sabit bir $x > 0$ için $h \to 0$ iken $t \to 0$ olur ve $h = xt$ yazılır. Ardından $\frac{1}{t}$ çarpanını logaritmanın üssüne taşıyıp $e = \lim_{t \to 0} (1 + t)^{1/t}$ temel limitini (Bölüm 2.1) kullanalım:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(\log_a x)' &= \lim_{t \to 0} \frac{1}{xt} \log_a(1 + t) \\
&= \frac{1}{x} \lim_{t \to 0} \log_a\!\left[(1 + t)^{1/t}\right] \\
&= \frac{1}{x} \log_a\!\left(\lim_{t \to 0} (1 + t)^{1/t}\right) = \frac{1}{x} \log_a e
\end{aligned}`,
        caption: String.raw`$\log_a$ fonksiyonunun sürekliliği sayesinde limit içeri alınır`,
      },
      {
        type: 'paragraph',
        text: String.raw`Burada $a = e$ seçilirse $\log_e e = \ln e = 1$ olduğundan doğrudan $(\ln x)' = \frac{1}{x}$ bulunur. Aynı şekilde $k = \frac{1}{t}$ (yani $r = \frac{1}{t}$) yazılırsa $\lim_{r \to \pm\infty}\left(1 + \frac{1}{r}\right)^r = e$ biçimiyle de aynı sonuca ulaşılır. Ayrıca $\log_a e = \frac{\ln e}{\ln a} = \frac{1}{\ln a}$ eşitliği sayesinde formülü iki eşdeğer biçimde yazabiliriz.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Logaritma Fonksiyonlarının Türevi',
        body: [
          String.raw`$x > 0$, $a > 0$ ve $a \neq 1$ olmak üzere temel logaritma türevleri ve $u(x) > 0$ için zincir kuralı genellemesi şöyledir:`,
        ],
        latex: String.raw`\begin{aligned}
(\ln x)' &= \frac{1}{x}, & [\ln u(x)]' &= \frac{u'(x)}{u(x)} \\
(\log_a x)' &= \frac{1}{x \ln a} = \frac{1}{x} \log_a e, & [\log_a u(x)]' &= \frac{u'(x)}{u(x) \ln a} = \frac{u'(x)}{u(x)} \log_a e
\end{aligned}`,
      },
      {
        type: 'heading',
        text: 'Taban Değiştirme Yoluyla Kısa Doğrulama',
      },
      {
        type: 'paragraph',
        text: String.raw`$(\ln x)' = \frac{1}{x}$ biliniyorsa herhangi bir taban için sıfırdan limit almak gerekmez. Taban değiştirme kuralıyla $\log_a x = \frac{\ln x}{\ln a}$ yazılır; paydadaki $\ln a$ bir sabit olduğu için türev dışına çıkar:`,
      },
      {
        type: 'formula',
        latex: String.raw`(\log_a x)' = \left(\frac{\ln x}{\ln a}\right)' = \frac{1}{\ln a} \cdot (\ln x)' = \frac{1}{x \ln a}`,
      },
      {
        type: 'heading',
        text: String.raw`$x < 0$ İçin Ne Olur? $(\ln |x|)'$ Kuralı`,
      },
      {
        type: 'paragraph',
        text: String.raw`$\ln x$ yalnızca $x > 0$ için tanımlıdır, fakat $\ln |x|$ ifadesi $x = 0$ dışındaki tüm reel sayılarda tanımlıdır. İki durumu ayrı ayrı inceleyelim:`,
      },
      {
        type: 'list',
        items: [
          String.raw`$x > 0$ ise $|x| = x$ olur ve $(\ln |x|)' = (\ln x)' = \dfrac{1}{x}$ elde edilir.`,
          String.raw`$x < 0$ ise $|x| = -x > 0$ olur. Zincir kuralıyla $(\ln(-x))' = \dfrac{(-x)'}{-x} = \dfrac{-1}{-x} = \dfrac{1}{x}$ bulunur.`,
        ],
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Mutlak Değerli Logaritmanın Türevi',
        body: [
          String.raw`İki eksinin birbirini götürmesi sayesinde her $x \neq 0$ için sonuç aynıdır. Bu kural özellikle integral hesabında $\int \frac{1}{x}\,dx = \ln|x| + C$ formülünün temelidir.`,
        ],
        latex: String.raw`\begin{aligned}
(\ln |x|)' &= \frac{1}{x} && (x \neq 0) \\
[\ln |u(x)|]' &= \frac{u'(x)}{u(x)} && (u(x) \neq 0)
\end{aligned}`,
      },
      {
        type: 'heading',
        text: 'Türev Almadan Önce Parçalama Taktiği',
      },
      {
        type: 'paragraph',
        text: String.raw`Bir logaritmanın içinde çarpım, bölüm veya kök varsa doğrudan zincir kuralını uygulamak gereksiz yere uzun bölüm türevleri üretir. Önce logaritma özellikleriyle ($\ln(AB) = \ln A + \ln B$, $\ln(A/B) = \ln A - \ln B$, $\ln(A^r) = r\ln A$) ifadeyi parçalayıp sonra türev almak hem hız kazandırır hem işaret hatasını azaltır.`,
      },
      {
        type: 'table',
        caption: 'Logaritma türev kuralları özeti',
        headers: ['Fonksiyon', 'Türev', 'Tanım Koşulu'],
        rows: [
          [String.raw`$\ln x$`, String.raw`$\dfrac{1}{x}$`, String.raw`$x > 0$`],
          [String.raw`$\ln |x|$`, String.raw`$\dfrac{1}{x}$`, String.raw`$x \neq 0$`],
          [String.raw`$\log_a x$`, String.raw`$\dfrac{1}{x \ln a}$`, String.raw`$x > 0,\; a > 0,\; a \neq 1$`],
          [String.raw`$\ln u(x)$`, String.raw`$\dfrac{u'(x)}{u(x)}$`, String.raw`$u(x) > 0$`],
          [String.raw`$\ln |u(x)|$`, String.raw`$\dfrac{u'(x)}{u(x)}$`, String.raw`$u(x) \neq 0$`],
          [String.raw`$\log_a u(x)$`, String.raw`$\dfrac{u'(x)}{u(x)\ln a}$`, String.raw`$u(x) > 0,\; a > 0,\; a \neq 1$`],
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Sık Yapılan Hata: Sabit Çarpan ve Zincir Kuralı',
        body: [
          String.raw`$(\ln(3x))'$ ifadesi $\frac{1}{3x}$ değildir. Zincir kuralı uygulanırsa $\frac{3}{3x} = \frac{1}{x}$ bulunur. Aynı sonuca $\ln(3x) = \ln 3 + \ln x$ parçalama taktiğini kullanarak da ulaşabilirsiniz; $(\ln 3)' = 0$ olduğu için geriye yalnızca $\frac{1}{x}$ kalır.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t6-ex1',
        title: 'Genel Tabanlı Bileşke Logaritma Türevi',
        problem: String.raw`$f(x) = \log_3(5x^2 + 1)$ fonksiyonunun türevini bulunuz.`,
        steps: [
          String.raw`Her $x \in \mathbb{R}$ için $5x^2 + 1 > 0$ olduğundan fonksiyon tüm reel eksende tanımlıdır.`,
          String.raw`$u(x) = 5x^2 + 1$ diyelim; iç fonksiyonun türevi $u'(x) = 10x$ olur.`,
          String.raw`Zincir kuralıyla genel tabanlı logaritma türevini uygulayalım: $[\log_a u(x)]' = \dfrac{u'(x)}{u(x)} \log_a e = \dfrac{u'(x)}{u(x)\ln a}$.`,
          String.raw`Yerine koyarsak $f'(x) = \dfrac{10x}{5x^2 + 1} \log_3 e = \dfrac{10x}{(5x^2 + 1)\ln 3}$ bulunur.`,
        ],
        finalAnswer: String.raw`$f'(x) = \dfrac{10x}{(5x^2 + 1)\ln 3} = \dfrac{10x}{5x^2 + 1}\log_3 e$`,
      },
      {
        id: 'ch3-t6-ex2',
        title: 'Önce Parçala, Sonra Türev Al',
        problem: String.raw`$y = \ln\!\sqrt{\dfrac{4 - x^2}{9 + x^2}}$ ($|x| < 2$) fonksiyonunun türevini hesaplayınız.`,
        steps: [
          String.raw`Kökü $\frac{1}{2}$ üssü olarak yazalım: $y = \ln\!\left(\dfrac{4 - x^2}{9 + x^2}\right)^{1/2} = \dfrac{1}{2}\ln\!\left(\dfrac{4 - x^2}{9 + x^2}\right)$.`,
          String.raw`Bölüm özelliğini kullanarak logaritmayı farka ayıralım: $y = \dfrac{1}{2}\bigl[\ln(4 - x^2) - \ln(9 + x^2)\bigr]$.`,
          String.raw`Şimdi her terimin türevini zincir kuralıyla alalım: $y' = \dfrac{1}{2}\left(\dfrac{-2x}{4 - x^2} - \dfrac{2x}{9 + x^2}\right)$.`,
          String.raw`Parantez dışındaki $\frac{1}{2}$ ile paylardaki $2$'leri sadeleştirelim: $y' = \dfrac{-x}{4 - x^2} - \dfrac{x}{9 + x^2}$.`,
          String.raw`İstenirse ortak paydada toplarsak: $y' = \dfrac{-x(9 + x^2) - x(4 - x^2)}{(4 - x^2)(9 + x^2)} = \dfrac{-9x - x^3 - 4x + x^3}{(4 - x^2)(9 + x^2)} = \dfrac{-13x}{(4 - x^2)(9 + x^2)}$.`,
        ],
        finalAnswer: String.raw`$y' = -\dfrac{13x}{(4 - x^2)(9 + x^2)}$`,
      },
      {
        id: 'ch3-t6-ex3',
        title: 'Köklü İç İçe Logaritma ve Sadeleştirme',
        problem: String.raw`$f(x) = \ln\!\left(x + \sqrt{x^2 + 1}\right)$ fonksiyonunun türevini bulup en sade biçimine getiriniz.`,
        steps: [
          String.raw`Her $x \in \mathbb{R}$ için $\sqrt{x^2 + 1} > |x|$ olduğundan $x + \sqrt{x^2 + 1} > 0$ sağlanır.`,
          String.raw`Zincir kuralıyla $u(x) = x + \sqrt{x^2 + 1}$ ifadesinin türevini alalım: $u'(x) = 1 + \dfrac{2x}{2\sqrt{x^2 + 1}} = 1 + \dfrac{x}{\sqrt{x^2 + 1}}$.`,
          String.raw`Ortak paydaya alırsak $u'(x) = \dfrac{\sqrt{x^2 + 1} + x}{\sqrt{x^2 + 1}}$ elde edilir.`,
          String.raw`$f'(x) = \dfrac{u'(x)}{u(x)}$ formülünde yerine yazalım: $f'(x) = \dfrac{\dfrac{x + \sqrt{x^2 + 1}}{\sqrt{x^2 + 1}}}{x + \sqrt{x^2 + 1}}$.`,
          String.raw`Pozitif $x + \sqrt{x^2 + 1}$ çarpanları sadeleşir ve geriye $f'(x) = \dfrac{1}{\sqrt{x^2 + 1}}$ kalır. (Bölüm 3.10'da bu fonksiyonun $\operatorname{arcsinh} x$ olduğunu göreceğiz.)`,
        ],
        finalAnswer: String.raw`$f'(x) = \dfrac{1}{\sqrt{x^2 + 1}}$`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t6-q1',
        difficulty: 'Temel',
        prompt: String.raw`$y = \ln(\sin^2 x)$ ($\sin x \neq 0$) fonksiyonunun türevini bulunuz.`,
        hint: String.raw`Üssü başa alıp $y = 2\ln|\sin x|$ yazarak türev almayı deneyin.`,
        answer: String.raw`$y' = 2\cot x$`,
        steps: [
          String.raw`Logaritmanın üs kuralıyla (tanım kümesini korumak için mutlak değerle) $y = 2\ln|\sin x|$ yazalım.`,
          String.raw`Mutlak değerli logaritma kuralı ve zincir kuralı ile $y' = 2 \cdot \dfrac{(\sin x)'}{\sin x} = 2\dfrac{\cos x}{\sin x} = 2\cot x$ bulunur.`,
        ],
      },
      {
        id: 'ch3-t6-q2',
        difficulty: 'Temel',
        prompt: String.raw`$y = \ln\!\bigl[(2x + 1)^3 (x^2 - 4)^4\bigr]$ fonksiyonunun türevini logaritma özellikleriyle parçalayarak hesaplayınız.`,
        hint: String.raw`Çarpımı toplama, üsleri katsayıya dönüştürün.`,
        answer: String.raw`$y' = \dfrac{6}{2x + 1} + \dfrac{8x}{x^2 - 4}$`,
        steps: [
          String.raw`İfade $(2x+1)^3(x^2-4)^4 > 0$ olduğu bölgede tanımlıdır; özelliklerle parçalayalım: $y = 3\ln|2x + 1| + 4\ln|x^2 - 4|$.`,
          String.raw`Her terimin türevini ayrı ayrı alalım: $y' = 3 \cdot \dfrac{2}{2x + 1} + 4 \cdot \dfrac{2x}{x^2 - 4}$.`,
          String.raw`Sadeleştirirsek $y' = \dfrac{6}{2x + 1} + \dfrac{8x}{x^2 - 4}$ elde edilir.`,
        ],
      },
      {
        id: 'ch3-t6-q3',
        difficulty: 'Orta',
        prompt: String.raw`$y = \ln(\ln x)$ ($x > 1$) fonksiyonunun türevini bulunuz.`,
        hint: String.raw`Dış fonksiyon $\ln u$, iç fonksiyon $u = \ln x$ biçiminde zincir kuralını uygulayın.`,
        answer: String.raw`$y' = \dfrac{1}{x \ln x}$`,
        steps: [
          String.raw`İç logaritmanın pozitif olması için $x > 1$ olmalıdır.`,
          String.raw`$u(x) = \ln x$ için $u'(x) = \dfrac{1}{x}$ bulunur.`,
          String.raw`Zincir kuralıyla $y' = \dfrac{u'(x)}{u(x)} = \dfrac{1/x}{\ln x} = \dfrac{1}{x\ln x}$ elde edilir.`,
        ],
      },
      {
        id: 'ch3-t6-q4',
        difficulty: 'İleri',
        prompt: String.raw`$y = \log_2 x \cdot \log_3 x$ ($x > 0$) fonksiyonunun türevini hesaplayınız.`,
        hint: String.raw`İsterseniz çarpım kuralını doğrudan kullanın, isterseniz her iki çarpanı $\ln x$ tabanına çevirin.`,
        answer: String.raw`$y' = \dfrac{2\ln x}{x \ln 2 \ln 3} = \dfrac{1}{x}\bigl(\log_2 e \log_3 x + \log_3 e \log_2 x\bigr)$`,
        steps: [
          String.raw`Taban değiştirme formülüyle $y = \dfrac{\ln x}{\ln 2} \cdot \dfrac{\ln x}{\ln 3} = \dfrac{(\ln x)^2}{\ln 2 \ln 3}$ yazalım.`,
          String.raw`Paydadaki $\ln 2 \ln 3$ sabit olduğundan zincir kuralıyla $y' = \dfrac{2\ln x \cdot (1/x)}{\ln 2 \ln 3} = \dfrac{2\ln x}{x \ln 2 \ln 3}$ bulunur.`,
          String.raw`Eşdeğer olarak $\dfrac{2\ln x}{x\ln 2\ln 3} = \dfrac{1}{x}\left(\dfrac{1}{\ln 2}\dfrac{\ln x}{\ln 3} + \dfrac{1}{\ln 3}\dfrac{\ln x}{\ln 2}\right) = \dfrac{1}{x}\bigl(\log_2 e \log_3 x + \log_3 e \log_2 x\bigr)$ biçiminde de yazılabilir.`,
        ],
      },
    ],
  },

  // =========================================================================
  // 3.7 Üstel Fonksiyonun Türevi
  // =========================================================================
  {
    id: 'ch3-t7',
    chapterId: 'ch3',
    number: '3.7',
    title: 'Üstel Fonksiyonun Türevi',
    shortSummary: String.raw`$(a^x)' = a^x \ln a$ ve $(e^x)' = e^x$ kurallarının türetilmesi.`,
    pdfPages: 'Kitap s. 134, 136',
    blocks: [
      {
        type: 'heading',
        text: 'Sezgi: Değişim Hızı Kendisiyle Orantılı Olan Eğriler',
      },
      {
        type: 'paragraph',
        text: String.raw`Üstel fonksiyonlar ($y = 2^x$, $y = e^x$, $y = 10^x$) büyüdükçe daha dik yükselir: nüfus artışı, bileşik faiz ya da radyoaktif bozunma gibi süreçlerde anlık değişim hızı o andaki miktarla doğru orantılıdır. Matematiksel olarak bu, $(a^x)' = k \cdot a^x$ biçiminde bir sabit $k$ çarpanı beklediğimiz anlamına gelir. Şimdi bu $k$ sabitinin tam olarak $\ln a$ olduğunu iki bağımsız yoldan göstereceğiz.`,
      },
      {
        type: 'heading',
        text: '1. Yol: Ters Fonksiyon Kuralından Türetme',
      },
      {
        type: 'paragraph',
        text: String.raw`$a > 0$ ve $a \neq 1$ olmak üzere $y = f(x) = a^x$ fonksiyonu $\mathbb{R} \to \mathbb{R}^+$ bire bir ve örten bir fonksiyondur. Tersi $x = f^{-1}(y) = \log_a y$ olur. Bölüm 3.3'teki ters fonksiyon türev kuralını uygulayalım:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(a^x)' &= \frac{1}{(\log_a y)'} = \frac{1}{\dfrac{1}{y \ln a}} = y \ln a
\end{aligned}`,
        caption: String.raw`$(\log_a y)' = \dfrac{1}{y \ln a} = \dfrac{1}{y}\log_a e$ sonucunun ters fonksiyon kuralında kullanımı`,
      },
      {
        type: 'paragraph',
        text: String.raw`$y = a^x$ yerine yazılırsa $(a^x)' = a^x \ln a$ elde edilir. (Aynı ifade $\dfrac{1}{\log_a e} = \log_e a = \ln a$ kullanılarak da doğrudan bulunur.)`,
      },
      {
        type: 'heading',
        text: '2. Yol: Doğal Logaritma Alarak Doğrudan Türetme',
      },
      {
        type: 'paragraph',
        text: String.raw`$y = a^x$ eşitliğinde $a > 0$ olduğundan her $x \in \mathbb{R}$ için $y > 0$ sağlanır. İki tarafın doğal logaritmasını alıp $x$'e göre türev alalım:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
y = a^x &\implies \ln y = x \ln a \\
&\implies \frac{y'}{y} = \ln a \\
&\implies y' = y \ln a = a^x \ln a
\end{aligned}`,
        caption: String.raw`Zincir kuralıyla $(\ln y)' = \dfrac{y'}{y}$ yazılır`,
      },
      {
        type: 'paragraph',
        text: String.raw`Aynı sonucu üçüncü bir kısa yol olarak $a^x = e^{\ln(a^x)} = e^{x \ln a}$ özdeşliği üzerinden $(e^x)' = e^x$ kuralını bildiğimizde de hemen görürüz: $(e^{x \ln a})' = e^{x \ln a} \cdot \ln a = a^x \ln a$.`,
      },
      {
        type: 'heading',
        text: String.raw`Neden $e$ Tabanı Benzersizdir?`,
      },
      {
        type: 'paragraph',
        text: String.raw`$(a^x)' = a^x \ln a$ formülünde $x = 0$ yazarsak $y = a^x$ eğrisinin $y$-eksenini kestiği $(0, 1)$ noktasındaki teğet eğimi tam olarak $\ln a$ çıkar. Örneğin $y = 2^x$ eğrisi $(0, 1)$ noktasından $\ln 2 \approx 0{,}693$ eğimiyle geçer; $y = 3^x$ eğrisi ise $\ln 3 \approx 1{,}099$ eğimiyle geçer. Bu sabit orantı katsayısını tam $1$ yapan tek taban $\ln a = 1$ denkleminin çözümü olan $a = e \approx 2{,}71828$ sayısıdır. Dolayısıyla $y = e^x$, türevi tam olarak kendisine eşit olan (ve $x = 0$'da eğimi $1$ olan) tek üstel fonksiyondur.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Üstel Fonksiyonların Türevi',
        body: [
          String.raw`$a > 0$, $a \neq 1$ ve türevlenebilir bir $u(x)$ fonksiyonu için temel kurallar ile zincir kuralı genellemeleri şöyledir:`,
        ],
        latex: String.raw`\begin{aligned}
(a^x)' &= a^x \ln a, & [a^{u(x)}]' &= a^{u(x)} u'(x) \ln a \\
(e^x)' &= e^x, & [e^{u(x)}]' &= e^{u(x)} u'(x)
\end{aligned}`,
      },
      {
        type: 'table',
        caption: 'Üstel türev kuralları özeti',
        headers: ['Fonksiyon', 'Türev', 'Not'],
        rows: [
          [String.raw`$e^x$`, String.raw`$e^x$`, String.raw`$\ln e = 1$ olduğu için katsayı yok`],
          [String.raw`$e^{u(x)}$`, String.raw`$e^{u(x)} u'(x)$`, 'İç üssün türeviyle çarpılır'],
          [String.raw`$a^x$`, String.raw`$a^x \ln a$`, String.raw`$a > 0,\; a \neq 1$`],
          [String.raw`$a^{u(x)}$`, String.raw`$a^{u(x)} u'(x) \ln a$`, 'Hem $u\'(x)$ hem $\\ln a$ çarpanı gelir'],
          [String.raw`$a^k$ ($k$ sabit)`, String.raw`$0$`, 'Değişken yoksa sabit fonksiyon'],
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Kuvvet Kuralıyla Karıştırmayın',
        body: [
          String.raw`Üstel fonksiyonun değişkeni üstedir, tabanda değildir. Bu yüzden $(e^x)' \neq x e^{x-1}$ ve $(2^x)' \neq x \cdot 2^{x-1}$. Ayrıca $e^2$ veya $2^\pi$ gibi ifadelerde hiç $x$ bulunmadığından türevleri doğrudan $0$'dır.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t7-ex1',
        title: String.raw`Doğal Üstel Fonksiyonda Zincir Kuralı`,
        problem: String.raw`$y = e^{3x^2 + 6x}$ fonksiyonunun türevini bulunuz.`,
        steps: [
          String.raw`$u(x) = 3x^2 + 6x$ dersek $y = e^{u(x)}$ olur.`,
          String.raw`İç fonksiyonun türevi: $u'(x) = 6x + 6$.`,
          String.raw`Zincir kuralıyla $[e^{u(x)}]' = e^{u(x)} u'(x)$ uygulayalım.`,
          String.raw`Yerine koyarsak $y' = (6x + 6)e^{3x^2 + 6x} = 6(x + 1)e^{3x^2 + 6x}$ elde edilir.`,
        ],
        finalAnswer: String.raw`$y' = 6(x + 1)e^{3x^2 + 6x}$`,
      },
      {
        id: 'ch3-t7-ex2',
        title: 'Genel Tabanlı Üstel Fonksiyonun Noktadaki Türevi',
        problem: String.raw`$f(x) = 2^{\cos(5x)}$ fonksiyonu için $f'(0)$ değerini hesaplayınız.`,
        steps: [
          String.raw`Taban $a = 2$ ve üs $u(x) = \cos(5x)$ olur.`,
          String.raw`Zincir kuralıyla iç üssün türevini alalım: $u'(x) = -\sin(5x) \cdot 5 = -5\sin(5x)$.`,
          String.raw`$[a^{u(x)}]' = a^{u(x)} u'(x) \ln a$ formülünü uygulayalım: $f'(x) = 2^{\cos(5x)} \cdot (-5\sin(5x)) \cdot \ln 2$.`,
          String.raw`$x = 0$ koyarsak $\sin 0 = 0$ ve $\cos 0 = 1$ olduğundan $f'(0) = -5 \cdot 2^1 \cdot 0 \cdot \ln 2 = 0$ bulunur.`,
        ],
        finalAnswer: String.raw`$f'(0) = 0$`,
      },
      {
        id: 'ch3-t7-ex3',
        title: 'Üstel Fonksiyonlu Bölüm Türevi',
        problem: String.raw`$y = \dfrac{2^x}{1 + 2^x}$ fonksiyonunun türevini bulup sadeleştiriniz.`,
        steps: [
          String.raw`Bölüm kuralını uygulayalım: $y' = \dfrac{(2^x)'(1 + 2^x) - 2^x(1 + 2^x)'}{(1 + 2^x)^2}$.`,
          String.raw`$(2^x)' = 2^x \ln 2$ ve $(1 + 2^x)' = 2^x \ln 2$ değerlerini yerine yazalım.`,
          String.raw`Payı düzenleyelim: $2^x \ln 2 \cdot (1 + 2^x) - 2^x \cdot 2^x \ln 2 = 2^x \ln 2 \cdot \bigl[(1 + 2^x) - 2^x\bigr] = 2^x \ln 2$.`,
          String.raw`Dolayısıyla $y' = \dfrac{2^x \ln 2}{(1 + 2^x)^2}$ elde edilir. (Bu ifade lojistik eğrinin türeviyle aynı biçimdedir.)`,
        ],
        finalAnswer: String.raw`$y' = \dfrac{2^x \ln 2}{(1 + 2^x)^2}$`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t7-q1',
        difficulty: 'Temel',
        prompt: String.raw`$y = 3^{5x - 2}$ fonksiyonunun türevini bulunuz.`,
        hint: String.raw`$[a^{u(x)}]' = a^{u(x)} u'(x) \ln a$ formülünde $a = 3$ ve $u(x) = 5x - 2$ alın.`,
        answer: String.raw`$y' = 5 \cdot 3^{5x - 2} \ln 3$`,
        steps: [
          String.raw`İç fonksiyon $u(x) = 5x - 2$ olup türevi $u'(x) = 5$'tir.`,
          String.raw`Genel tabanlı üstel türev kuralıyla $y' = 3^{5x - 2} \cdot 5 \cdot \ln 3 = 5 \cdot 3^{5x - 2} \ln 3$ bulunur.`,
        ],
      },
      {
        id: 'ch3-t7-q2',
        difficulty: 'Temel',
        prompt: String.raw`$y = (x + 1)e^{-x}$ fonksiyonunun türevini bulup en sade biçimde yazınız.`,
        hint: String.raw`Çarpım kuralını ve $(e^{-x})' = -e^{-x}$ eşitliğini kullanın.`,
        answer: String.raw`$y' = -x e^{-x}$`,
        steps: [
          String.raw`Çarpım kuralını uygulayalım: $y' = (x + 1)' e^{-x} + (x + 1)(e^{-x})'$.`,
          String.raw`Türevleri yerine koyarsak $y' = 1 \cdot e^{-x} + (x + 1)(-e^{-x})$.`,
          String.raw`$e^{-x}$ ortak çarpanına alalım: $y' = e^{-x}\bigl(1 - x - 1\bigr) = -x e^{-x}$.`,
        ],
      },
      {
        id: 'ch3-t7-q3',
        difficulty: 'Orta',
        prompt: String.raw`$y = 2^{1/x}$ ($x \neq 0$) fonksiyonunun türevini hesaplayınız.`,
        hint: String.raw`$u(x) = x^{-1}$ olduğu için $u'(x) = -\dfrac{1}{x^2}$ olur.`,
        answer: String.raw`$y' = -\dfrac{2^{1/x}\ln 2}{x^2}$`,
        steps: [
          String.raw`$u(x) = \dfrac{1}{x} = x^{-1}$ için $u'(x) = -\dfrac{1}{x^2}$ elde edilir.`,
          String.raw`Zincir kuralıyla $y' = 2^{1/x} \cdot \left(-\dfrac{1}{x^2}\right) \cdot \ln 2 = -\dfrac{2^{1/x}\ln 2}{x^2}$ bulunur.`,
        ],
      },
      {
        id: 'ch3-t7-q4',
        difficulty: 'İleri',
        prompt: String.raw`$a > 0$, $a \neq 1$ ve $b \in \mathbb{R}$ olmak üzere $y = a^x \sin(bx)$ fonksiyonunun türevini bulunuz.`,
        hint: String.raw`Çarpım kuralından sonra $a^x$ ortak çarpanını dışarı alın.`,
        answer: String.raw`$y' = a^x\bigl(\ln a \sin(bx) + b\cos(bx)\bigr)$`,
        steps: [
          String.raw`Çarpım kuralıyla $y' = (a^x)' \sin(bx) + a^x [\sin(bx)]'$ yazalım.`,
          String.raw`$(a^x)' = a^x \ln a$ ve $[\sin(bx)]' = b\cos(bx)$ yerine koyalım.`,
          String.raw`$y' = a^x \ln a \sin(bx) + a^x b\cos(bx) = a^x\bigl(\ln a \sin(bx) + b\cos(bx)\bigr)$ elde edilir.`,
        ],
      },
    ],
  },

  // =========================================================================
  // 3.8 Logaritmik Türev Alma
  // =========================================================================
  {
    id: 'ch3-t8',
    chapterId: 'ch3',
    number: '3.8',
    title: 'Logaritmik Türev Alma',
    shortSummary: String.raw`$u(x)^{v(x)}$ biçimli fonksiyonlar ve çok çarpanlı ifadelerde $\ln$ ile türev tekniği.`,
    pdfPages: 'Kitap s. 135–136',
    blocks: [
      {
        type: 'heading',
        text: 'Üç Benzer Biçim, Üç Farklı Kural',
      },
      {
        type: 'paragraph',
        text: String.raw`Sınavlarda en sık yapılan hatalardan biri değişkenin tabanda mı, üste mi yoksa her ikisinde birden mi olduğunu ayırt etmeden kural uygulamaktır. Aşağıdaki tabloda dört temel kalıbı yan yana görebilirsiniz:`,
      },
      {
        type: 'table',
        caption: 'Sabit, kuvvet, üstel ve değişken tabanlı-üslü ifadelerin karşılaştırılması',
        headers: ['Biçim', 'Örnek', 'Değişken Nerede?', 'Türev Formülü'],
        rows: [
          [String.raw`Sabit $c^k$`, String.raw`$e^2,\; \pi^3$`, 'Hiçbir yerde', String.raw`$0$`],
          [String.raw`Kuvvet $x^c$`, String.raw`$x^5,\; x^{\pi}$`, 'Yalnız tabanda', String.raw`$c x^{c-1}$ (kuvvet kuralı)`],
          [String.raw`Üstel $c^x$ ($c>0$)`, String.raw`$2^x,\; e^x$`, 'Yalnız üste', String.raw`$c^x \ln c$ (üstel kural)`],
          [String.raw`Değişken taban ve üs $u(x)^{v(x)}$`, String.raw`$x^x,\; (\cos x)^{\sin x}$`, 'Hem tabanda hem üste', String.raw`$u^v\!\left[v'\ln u + v\dfrac{u'}{u}\right]$`],
        ],
      },
      {
        type: 'heading',
        text: String.raw`Neden Ne $v u^{v-1}$ Ne de $u^v \ln u$ Tek Başına Yeterli Değildir?`,
      },
      {
        type: 'paragraph',
        text: String.raw`En ünlü örnek olan $y = x^x$ ($x > 0$) fonksiyonunu düşünelim:`,
      },
      {
        type: 'list',
        items: [
          String.raw`Üssü sabit sanıp kuvvet kuralını uygularsanız $x \cdot x^{x-1} = x^x$ bulursunuz; bu, üssün $x$ ile birlikte değişmesinin yarattığı artışı tamamen yok sayar.`,
          String.raw`Tabanı sabit sanıp üstel kuralı uygularsanız $x^x \ln x$ bulursunuz; bu da tabanın $x$ ile birlikte büyümesinin katkısını gözden kaçırır.`,
          String.raw`Gerçek türev bu iki etkinin toplamıdır: $(x^x)' = x^x \ln x + x^x = x^x(\ln x + 1)$.`,
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`Logaritmik türev alma bu iki etkiyi aynı anda, hiçbirini unutmadan ortaya çıkarır. Çünkü $\ln$ operatörü üssü çarpıma indirger; ardından çarpım kuralı iki terimi otomatik olarak üretir.`,
      },
      {
        type: 'heading',
        text: 'Genel Formülün Türetilmesi',
      },
      {
        type: 'paragraph',
        text: String.raw`$u(x) > 0$ ve hem $u(x)$ hem $v(x)$ türevlenebilir olsun. $y = [u(x)]^{v(x)}$ eşitliğinin iki tarafının doğal logaritmasını alalım:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\ln y &= v(x) \ln u(x) \\
\frac{y'}{y} &= v'(x) \ln u(x) + v(x) \frac{u'(x)}{u(x)} \\
y' &= [u(x)]^{v(x)} \left[ v'(x) \ln u(x) + v(x) \frac{u'(x)}{u(x)} \right]
\end{aligned}`,
        caption: String.raw`Logaritmik türevle elde edilen genel $u(x)^{v(x)}$ formülü`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Alternatif Yazım: $e^{v(x)\ln u(x)}$ Kısayolu',
        body: [
          String.raw`Formülü ezberlemek yerine her zaman $\ln y$ alabilir ya da doğrudan $u(x)^{v(x)} = e^{v(x)\ln u(x)}$ yazıp zincir kuralı uygulayabilirsiniz. İki yol da bire bir aynı ifadeyi verir:`,
        ],
        latex: String.raw`\left(e^{v \ln u}\right)' = e^{v \ln u}\left(v' \ln u + v\frac{u'}{u}\right) = u^v\left(v' \ln u + v\frac{u'}{u}\right)`,
      },
      {
        type: 'heading',
        text: 'Adım Adım Logaritmik Türev Reçetesi',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`İfade $u(x)^{v(x)}$ biçimindeyse $u(x) > 0$ aralığında çalışın. Çok çarpanlı rasyonel/köklü ifadelerde $y$ işaret değiştirebildiğinden $\ln |y|$ kullanın.`,
          String.raw`Eşitliğin her iki tarafının doğal logaritmasını ($\ln$) alın.`,
          String.raw`Logaritma kurallarıyla üsleri başa indirin, çarpımları toplama ve bölümleri farka ayırın.`,
          String.raw`İki tarafın $x$'e göre türevini alın: sol taraf zincir kuralıyla daima $\dfrac{y'}{y}$ olur.`,
          String.raw`İki tarafı $y$ ile çarpın ve $y$ yerine başlangıçtaki ifadeyi yazın.`,
        ],
      },
      {
        type: 'heading',
        text: 'İkinci Kullanım Alanı: Çok Çarpanlı ve Köklü İfadeler',
      },
      {
        type: 'paragraph',
        text: String.raw`Logaritmik türev yalnızca $u(x)^{v(x)}$ için değildir. Birden çok parantez kuvveti, kök ve bölüm içeren bir ifadenin türevini doğrudan bölüm ve çarpım kurallarıyla almak sayfa dolusu cebire yol açar. $\ln |y|$ aldığınızda tüm bu çarpanlar basit birer kesir toplamına dönüşür. Ayrıca $y' = y \cdot (\text{kesir toplamı})$ yapısı, $xy' = y(\cdots)$ türü diferansiyel denklemleri doğrulamada da olağanüstü pratiktir.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: String.raw`Parantez Uyarısı: $x^{(x^x)}$ ile $(x^x)^x$ Aynı Değildir`,
        body: [
          String.raw`Üs alma işlemi sağdan sola gruplanır: $x^{x^x}$ ifadesi $x^{(x^x)}$ demektir ve $\ln y = x^x \ln x$ verir. Oysa $(x^x)^x = x^{x^2}$ olur ve $\ln y = x^2 \ln x$ verir; türevleri tamamen farklıdır.`,
        ],
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Ezberlemek Yerine Her Seferinde İki Satırda Türetin',
        body: [
          String.raw`$u^v$ formülünü karıştırma riskine karşı doğrudan $\ln y = v \ln u$ yazıp $\frac{y'}{y}$ satırını atlamadan çözmek sınavlarda en güvenilir stratejidir.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t8-ex1',
        title: String.raw`Klasik Örnek: $y = x^x$`,
        problem: String.raw`$y = x^x$ ($x > 0$) fonksiyonunun türevini logaritmik türev alma yöntemiyle bulunuz.`,
        steps: [
          String.raw`$x > 0$ için $y > 0$ olduğundan iki tarafın doğal logaritmasını alabiliriz: $\ln y = \ln(x^x) = x \ln x$.`,
          String.raw`Her iki tarafın $x$'e göre türevini alalım. Sağ tarafta çarpım kuralı kullanılır: $\dfrac{y'}{y} = (x)'\ln x + x(\ln x)'$.`,
          String.raw`Sadeleştirme: $\dfrac{y'}{y} = 1 \cdot \ln x + x \cdot \dfrac{1}{x} = \ln x + 1$.`,
          String.raw`İki tarafı $y = x^x$ ile çarpalım: $y' = x^x(\ln x + 1)$.`,
        ],
        finalAnswer: String.raw`$y' = x^x(\ln x + 1)$`,
      },
      {
        id: 'ch3-t8-ex2',
        title: String.raw`Trigonometrik Taban ve Üs: $y = (\cos x)^{\sin x}$`,
        problem: String.raw`$\cos x > 0$ olan aralıklarda $y = (\cos x)^{\sin x}$ fonksiyonunun türevini bulunuz.`,
        steps: [
          String.raw`İki tarafın doğal logaritmasını alıp üssü başa indirelim: $\ln y = \sin x \cdot \ln(\cos x)$.`,
          String.raw`$x$'e göre türev alalım (sağda çarpım kuralı ve zincir kuralı birlikte uygulanır): $\dfrac{y'}{y} = \cos x \cdot \ln(\cos x) + \sin x \cdot \dfrac{-\sin x}{\cos x}$.`,
          String.raw`$\dfrac{\sin x}{\cos x} = \tan x$ yazarak düzenleyelim: $\dfrac{y'}{y} = \cos x \ln(\cos x) - \sin x \tan x$.`,
          String.raw`İki tarafı $y = (\cos x)^{\sin x}$ ile çarpalım: $y' = (\cos x)^{\sin x}\bigl[\cos x \ln(\cos x) - \sin x \tan x\bigr]$.`,
        ],
        finalAnswer: String.raw`$y' = (\cos x)^{\sin x}\bigl[\cos x \ln(\cos x) - \sin x \tan x\bigr]$`,
      },
      {
        id: 'ch3-t8-ex3',
        title: String.raw`İç İçe Logaritma: $y = (\ln x)^{\ln x}$`,
        problem: String.raw`$y = (\ln x)^{\ln x}$ ($x > 1$) fonksiyonunun türevini hesaplayınız.`,
        steps: [
          String.raw`$x > 1$ için $\ln x > 0$ olduğundan ifade tanımlı ve pozitiftir.`,
          String.raw`Doğal logaritma alalım: $\ln y = \ln x \cdot \ln(\ln x)$.`,
          String.raw`Çarpım kuralı ve $[\ln(\ln x)]' = \dfrac{1}{x\ln x}$ sonucunu kullanarak türev alalım: $\dfrac{y'}{y} = \dfrac{1}{x}\ln(\ln x) + \ln x \cdot \dfrac{1}{x\ln x}$.`,
          String.raw`$\ln x$ çarpanları sadeleşir: $\dfrac{y'}{y} = \dfrac{\ln(\ln x)}{x} + \dfrac{1}{x} = \dfrac{1 + \ln(\ln x)}{x}$.`,
          String.raw`İki tarafı $y$ ile çarpalım: $y' = (\ln x)^{\ln x} \cdot \dfrac{1 + \ln(\ln x)}{x}$.`,
        ],
        finalAnswer: String.raw`$y' = \dfrac{(\ln x)^{\ln x}}{x}\bigl[1 + \ln(\ln x)\bigr]$`,
      },
      {
        id: 'ch3-t8-ex4',
        title: String.raw`Üs Kulesi: $y = x^{(x^x)}$`,
        problem: String.raw`$y = x^{(x^x)}$ ($x > 0$) fonksiyonunun türevini bulunuz.`,
        steps: [
          String.raw`İki tarafın doğal logaritmasını alalım; dış üs $x^x$ başa çarpan olarak iner: $\ln y = x^x \ln x$.`,
          String.raw`Sağ tarafta çarpım kuralını uygulayalım: $\dfrac{y'}{y} = (x^x)' \ln x + x^x \cdot \dfrac{1}{x}$.`,
          String.raw`Örnek 1'de bulduğumuz $(x^x)' = x^x(\ln x + 1)$ sonucunu yerine yazalım: $\dfrac{y'}{y} = x^x(\ln x + 1)\ln x + x^x \cdot \dfrac{1}{x}$.`,
          String.raw`$x^x$ ortak çarpanına alalım: $\dfrac{y'}{y} = x^x\left[\ln x(\ln x + 1) + \dfrac{1}{x}\right]$.`,
          String.raw`İki tarafı $y = x^{(x^x)}$ ile çarparsak nihai sonuç elde edilir.`,
        ],
        finalAnswer: String.raw`$y' = x^{(x^x)} x^x \left[(\ln x)^2 + \ln x + \dfrac{1}{x}\right]$`,
      },
      {
        id: 'ch3-t8-ex5',
        title: 'Çok Çarpanlı Rasyonel ve Köklü İfade',
        problem: String.raw`$y = \dfrac{(x + 1)^3 \sqrt{x^2 + 4}}{(2x - 1)^4}$ ($x \neq -1,\; x \neq \tfrac{1}{2}$) fonksiyonunun türevini logaritmik türevle bulunuz.`,
        steps: [
          String.raw`$y$'nin işareti değişebileceğinden mutlak değerli logaritma alalım: $\ln |y| = \ln\left|\dfrac{(x+1)^3\sqrt{x^2+4}}{(2x-1)^4}\right|$.`,
          String.raw`Logaritma özellikleriyle açalım: $\ln |y| = 3\ln|x + 1| + \dfrac{1}{2}\ln(x^2 + 4) - 4\ln|2x - 1|$.`,
          String.raw`Her terimin $x$'e göre türevini alalım: $\dfrac{y'}{y} = 3 \cdot \dfrac{1}{x + 1} + \dfrac{1}{2} \cdot \dfrac{2x}{x^2 + 4} - 4 \cdot \dfrac{2}{2x - 1}$.`,
          String.raw`Sadeleştirip $y$ ile çarpalım: $y' = y\left(\dfrac{3}{x + 1} + \dfrac{x}{x^2 + 4} - \dfrac{8}{2x - 1}\right)$.`,
        ],
        finalAnswer: String.raw`$y' = \dfrac{(x + 1)^3 \sqrt{x^2 + 4}}{(2x - 1)^4}\left(\dfrac{3}{x + 1} + \dfrac{x}{x^2 + 4} - \dfrac{8}{2x - 1}\right)$`,
      },
      {
        id: 'ch3-t8-ex6',
        title: 'Diferansiyel Denklem Doğrulama',
        problem: String.raw`$y = x e^{2x}$ fonksiyonunun $xy' = y(1 + 2x)$ denklemini sağladığını gösteriniz.`,
        steps: [
          String.raw`1. Yöntem (doğrudan türev): Çarpım kuralıyla $y' = 1 \cdot e^{2x} + x \cdot 2e^{2x} = e^{2x}(1 + 2x)$ bulunur.`,
          String.raw`Sol tarafı hesaplayalım: $xy' = x e^{2x}(1 + 2x)$. Sağ taraf ise $y(1 + 2x) = x e^{2x}(1 + 2x)$ olduğundan $xy' = y(1 + 2x)$ özdeşliği sağlanır.`,
          String.raw`2. Yöntem (logaritmik türev kısayolu, $x \neq 0$): $\ln|y| = \ln|x| + 2x \implies \dfrac{y'}{y} = \dfrac{1}{x} + 2 = \dfrac{1 + 2x}{x}$. İçler-dışlar çarpımı doğrudan $xy' = y(1 + 2x)$ verir. $x = 0$ için de $0 = 0$ sağlanır.`,
        ],
        finalAnswer: String.raw`$xy' = x e^{2x}(1 + 2x) = y(1 + 2x)$ olduğundan denklem her $x \in \mathbb{R}$ için sağlanır.`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t8-q1',
        difficulty: 'Temel',
        prompt: String.raw`$y = (1 + x^2)^x$ fonksiyonunun türevini bulunuz.`,
        hint: String.raw`$\ln y = x\ln(1 + x^2)$ yazıp sağda çarpım kuralını uygulayın.`,
        answer: String.raw`$y' = (1 + x^2)^x\left[\ln(1 + x^2) + \dfrac{2x^2}{1 + x^2}\right]$`,
        steps: [
          String.raw`Her $x \in \mathbb{R}$ için $1 + x^2 > 0$ olduğundan $\ln y = x\ln(1 + x^2)$ yazılır.`,
          String.raw`Türev alırsak $\dfrac{y'}{y} = 1 \cdot \ln(1 + x^2) + x \cdot \dfrac{2x}{1 + x^2} = \ln(1 + x^2) + \dfrac{2x^2}{1 + x^2}$.`,
          String.raw`$y = (1 + x^2)^x$ ile çarparsak sonuç elde edilir.`,
        ],
      },
      {
        id: 'ch3-t8-q2',
        difficulty: 'Orta',
        prompt: String.raw`$f(x) = x^{\sin x}$ ($x > 0$) fonksiyonu için $f'\!\left(\dfrac{\pi}{2}\right)$ değerini hesaplayınız.`,
        hint: String.raw`Önce $\ln y = \sin x \ln x$ üzerinden $f'(x)$ ifadesini bulun, sonra $x = \pi/2$ yazın.`,
        answer: String.raw`$f'\!\left(\dfrac{\pi}{2}\right) = 1$`,
        steps: [
          String.raw`$\ln y = \sin x \cdot \ln x \implies \dfrac{y'}{y} = \cos x \ln x + \dfrac{\sin x}{x}$.`,
          String.raw`Dolayısıyla $f'(x) = x^{\sin x}\left(\cos x \ln x + \dfrac{\sin x}{x}\right)$.`,
          String.raw`$x = \dfrac{\pi}{2}$ koyarsak $\sin\!\dfrac{\pi}{2} = 1$ ve $\cos\!\dfrac{\pi}{2} = 0$ olduğundan $f'\!\left(\dfrac{\pi}{2}\right) = \left(\dfrac{\pi}{2}\right)^1\left(0 + \dfrac{1}{\pi/2}\right) = \dfrac{\pi}{2} \cdot \dfrac{2}{\pi} = 1$.`,
        ],
      },
      {
        id: 'ch3-t8-q3',
        difficulty: 'Orta',
        prompt: String.raw`$y = x^{\ln x}$ ($x > 0$) fonksiyonunun türevini bulup en sade biçimde yazınız.`,
        hint: String.raw`$\ln y = (\ln x)^2$ ifadesinde üs kuralı ve zincir kuralını uygulayın.`,
        answer: String.raw`$y' = 2 x^{\ln x - 1} \ln x$`,
        steps: [
          String.raw`İki tarafın doğal logaritmasını alalım: $\ln y = \ln x \cdot \ln x = (\ln x)^2$.`,
          String.raw`Türev alalım: $\dfrac{y'}{y} = 2\ln x \cdot \dfrac{1}{x} = \dfrac{2\ln x}{x}$.`,
          String.raw`$y = x^{\ln x}$ ile çarparsak $y' = x^{\ln x} \cdot \dfrac{2\ln x}{x} = 2 x^{\ln x - 1} \ln x$ bulunur.`,
        ],
      },
      {
        id: 'ch3-t8-q4',
        difficulty: 'İleri',
        prompt: String.raw`$y = \left(1 + \dfrac{1}{x}\right)^x$ ($x > 0$) fonksiyonunun türevini hesaplayınız.`,
        hint: String.raw`$\ln y = x\ln\!\left(1 + \frac{1}{x}\right)$ türevinde $\left(1 + \frac{1}{x}\right)' = -\frac{1}{x^2}$ olur.`,
        answer: String.raw`$y' = \left(1 + \dfrac{1}{x}\right)^x\left[\ln\!\left(1 + \dfrac{1}{x}\right) - \dfrac{1}{x + 1}\right]$`,
        steps: [
          String.raw`$\ln y = x\ln\!\left(1 + \dfrac{1}{x}\right)$ yazıp iki tarafın türevini alalım.`,
          String.raw`$\dfrac{y'}{y} = \ln\!\left(1 + \dfrac{1}{x}\right) + x \cdot \dfrac{-1/x^2}{1 + 1/x}$.`,
          String.raw`İkinci terimi sadeleştirelim: $\dfrac{-1/x}{(x + 1)/x} = -\dfrac{1}{x + 1}$.`,
          String.raw`$y$ ile çarparsak $y' = \left(1 + \dfrac{1}{x}\right)^x\left[\ln\!\left(1 + \dfrac{1}{x}\right) - \dfrac{1}{x + 1}\right]$ elde edilir.`,
        ],
      },
      {
        id: 'ch3-t8-q5',
        difficulty: 'İleri',
        prompt: String.raw`$y = x e^{-x^2/2}$ fonksiyonunun $xy' = y(1 - x^2)$ denklemini sağladığını gösteriniz.`,
        hint: String.raw`İsterseniz doğrudan çarpım kuralıyla, isterseniz $x \neq 0$ için $\ln|y| = \ln|x| - \frac{x^2}{2}$ yazarak doğrulayın.`,
        answer: String.raw`$xy' = x e^{-x^2/2}(1 - x^2) = y(1 - x^2)$ (sağlanır)`,
        steps: [
          String.raw`Çarpım ve zincir kuralıyla $y' = 1 \cdot e^{-x^2/2} + x \cdot (-x) e^{-x^2/2} = e^{-x^2/2}(1 - x^2)$ bulunur.`,
          String.raw`İki tarafı $x$ ile çarpalım: $xy' = x e^{-x^2/2}(1 - x^2) = y(1 - x^2)$.`,
          String.raw`Logaritmik kontrol ($x \neq 0$): $\ln|y| = \ln|x| - \dfrac{x^2}{2} \implies \dfrac{y'}{y} = \dfrac{1}{x} - x = \dfrac{1 - x^2}{x} \implies xy' = y(1 - x^2)$. $x = 0$ için de $0 = 0$ sağlanır.`,
        ],
      },
    ],
  },

  // =========================================================================
  // 3.9 Hiperbolik Fonksiyonların Türevi
  // =========================================================================
  {
    id: 'ch3-t9',
    chapterId: 'ch3',
    number: '3.9',
    title: 'Hiperbolik Fonksiyonların Türevi',
    shortSummary: String.raw`$\sinh, \cosh, \tanh, \coth, \operatorname{sech}$ ve $\operatorname{csch}$ türevleri ile trigonometrik işaret karşılaştırması.`,
    pdfPages: 'Kitap s. 137–138',
    blocks: [
      {
        type: 'heading',
        text: 'Üstel Tanımlardan Yola Çıkış',
      },
      {
        type: 'paragraph',
        text: String.raw`Hiperbolik fonksiyonlar Bölüm 1.7'de $e^x$ ve $e^{-x}$ cinsinden tanımlanmıştı. Bu yüzden türevlerini bulmak için yeni bir limite hiç ihtiyaç yoktur; $(e^x)' = e^x$ ve $(e^{-x})' = -e^{-x}$ bilgisini doğrudan uygulamak yeterlidir.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\sinh x &= \frac{e^x - e^{-x}}{2}, & \cosh x &= \frac{e^x + e^{-x}}{2}, & \tanh x &= \frac{\sinh x}{\cosh x} \\
\coth x &= \frac{\cosh x}{\sinh x}, & \operatorname{sech} x &= \frac{1}{\cosh x}, & \operatorname{csch} x &= \frac{1}{\sinh x}
\end{aligned}`,
        caption: 'Temel hiperbolik tanımlar (ayrıca $\\cosh^2 x - \\sinh^2 x = 1$ özdeşliğini hatırlayalım)',
      },
      {
        type: 'heading',
        text: 'Altı Hiperbolik Türevin Tek Tek Türetilmesi',
      },
      {
        type: 'paragraph',
        text: String.raw`İlk olarak $\sinh x$ ve $\cosh x$ fonksiyonlarının türevlerini doğrudan üstel tanımlardan hesaplayalım:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(\sinh x)' &= \left(\frac{e^x - e^{-x}}{2}\right)' = \frac{e^x - (-e^{-x})}{2} = \frac{e^x + e^{-x}}{2} = \cosh x \\
(\cosh x)' &= \left(\frac{e^x + e^{-x}}{2}\right)' = \frac{e^x + (-e^{-x})}{2} = \frac{e^x - e^{-x}}{2} = \sinh x
\end{aligned}`,
        caption: 'Dikkat: $(\\cosh x)\'$ önünde eksi işareti YOKTUR',
      },
      {
        type: 'paragraph',
        text: String.raw`Şimdi bölüm kuralını ve temel $\cosh^2 x - \sinh^2 x = 1$ hiperbolik özdeşliğini kullanarak $\tanh x$ ile $\coth x$ türevlerini elde edelim:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(\tanh x)' &= \left(\frac{\sinh x}{\cosh x}\right)' = \frac{\cosh x \cdot \cosh x - \sinh x \cdot \sinh x}{\cosh^2 x} \\
&= \frac{\cosh^2 x - \sinh^2 x}{\cosh^2 x} = \frac{1}{\cosh^2 x} = \operatorname{sech}^2 x \\[6pt]
(\coth x)' &= \left(\frac{\cosh x}{\sinh x}\right)' = \frac{\sinh x \cdot \sinh x - \cosh x \cdot \cosh x}{\sinh^2 x} \\
&= \frac{\sinh^2 x - \cosh^2 x}{\sinh^2 x} = \frac{-1}{\sinh^2 x} = -\operatorname{csch}^2 x \quad (x \neq 0)
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`Son olarak $\operatorname{sech} x = (\cosh x)^{-1}$ ve $\operatorname{csch} x = (\sinh x)^{-1}$ ifadelerine zincir kuralını uygulayalım:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(\operatorname{sech} x)' &= \bigl[(\cosh x)^{-1}\bigr]' = -\frac{\sinh x}{\cosh^2 x} = -\frac{1}{\cosh x}\cdot\frac{\sinh x}{\cosh x} = -\operatorname{sech} x \tanh x \\[6pt]
(\operatorname{csch} x)' &= \bigl[(\sinh x)^{-1}\bigr]' = -\frac{\cosh x}{\sinh^2 x} = -\frac{1}{\sinh x}\cdot\frac{\cosh x}{\sinh x} = -\operatorname{csch} x \coth x \quad (x \neq 0)
\end{aligned}`,
      },
      {
        type: 'heading',
        text: 'Trigonometrik ve Hiperbolik İşaret Karşılaştırması',
      },
      {
        type: 'paragraph',
        text: String.raw`İki ailenin formülleri şekil olarak neredeyse aynıdır; bütün fark eksi işaretlerinin dağılımındadır. Aşağıdaki yan yana tablo ezber yükünü sıfıra indirir:`,
      },
      {
        type: 'table',
        caption: 'Trigonometrik ve hiperbolik türev işaretlerinin karşılaştırması',
        headers: ['Trigonometrik Türev', 'Hiperbolik Türev', 'İşaret Farkı'],
        rows: [
          [String.raw`$(\sin x)' = \cos x$`, String.raw`$(\sinh x)' = \cosh x$`, 'İkisi de $+$'],
          [String.raw`$(\cos x)' = -\sin x$`, String.raw`$(\cosh x)' = +\sinh x$`, 'FARKLI: $\\cosh$ pozitiftir'],
          [String.raw`$(\tan x)' = \sec^2 x$`, String.raw`$(\tanh x)' = \operatorname{sech}^2 x$`, 'İkisi de $+$'],
          [String.raw`$(\cot x)' = -\csc^2 x$`, String.raw`$(\coth x)' = -\operatorname{csch}^2 x$`, 'İkisi de $-$'],
          [String.raw`$(\sec x)' = +\sec x \tan x$`, String.raw`$(\operatorname{sech} x)' = -\operatorname{sech} x \tanh x$`, 'FARKLI: $\\operatorname{sech}$ negatiftir'],
          [String.raw`$(\csc x)' = -\csc x \cot x$`, String.raw`$(\operatorname{csch} x)' = -\operatorname{csch} x \coth x$`, 'İkisi de $-$'],
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'İşaretleri Akılda Tutmanın Kolay Yolu',
        body: [
          String.raw`Trigonometride "co-" ile başlayan üç fonksiyon ($\cos, \cot, \csc$) eksi işaretlidir. Hiperboliklerde ise tablodaki ilk üç ($\sinh, \cosh, \tanh$) artı, son üç ($\coth, \operatorname{sech}, \operatorname{csch}$) eksi işaretlidir. Bu kural $\operatorname{sech} x$ eğrisinin $x > 0$ için azalan, $\cosh x$ eğrisinin ise $x > 0$ için artan olmasıyla da doğrudan uyuşur.`,
        ],
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Zincir Kuralı ve Temel Özdeşlik Hatırlatması',
        body: [
          String.raw`İçinde $u(x)$ bulunan her hiperbolik türevde sonuç $u'(x)$ ile çarpılır; örneğin $[\sinh u(x)]' = \cosh u(x) \cdot u'(x)$. Sadeleştirmelerde şu iki özdeşlik sürekli işinize yarar:`,
        ],
        latex: String.raw`\cosh^2 x - \sinh^2 x = 1, \qquad 1 - \tanh^2 x = \operatorname{sech}^2 x, \qquad \coth^2 x - 1 = \operatorname{csch}^2 x`,
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t9-ex1',
        title: 'Üstel Tanıma Dönerek Sadeleştirme',
        problem: String.raw`$y = \cosh(\ln x)$ ($x > 0$) fonksiyonunun türevini bulup en sade cebirsel biçimde yazınız.`,
        steps: [
          String.raw`Zincir kuralıyla $y' = \sinh(\ln x) \cdot (\ln x)' = \dfrac{1}{x}\sinh(\ln x)$ elde edilir.`,
          String.raw`$\sinh$ fonksiyonunun üstel tanımını kullanalım: $\sinh(\ln x) = \dfrac{e^{\ln x} - e^{-\ln x}}{2}$.`,
          String.raw`$e^{\ln x} = x$ ve $e^{-\ln x} = e^{\ln(x^{-1})} = \dfrac{1}{x}$ olduğundan $\sinh(\ln x) = \dfrac{x - 1/x}{2} = \dfrac{x^2 - 1}{2x}$ olur.`,
          String.raw`Baştaki $\dfrac{1}{x}$ çarpanıyla birleştirelim: $y' = \dfrac{1}{x}\cdot\dfrac{x^2 - 1}{2x} = \dfrac{x^2 - 1}{2x^2}$.`,
        ],
        finalAnswer: String.raw`$y' = \dfrac{x^2 - 1}{2x^2}$`,
      },
      {
        id: 'ch3-t9-ex2',
        title: 'Ters Trigonometrik ve Hiperbolik Bileşkesi',
        problem: String.raw`$f(x) = \arctan(\tanh x)$ fonksiyonu için $f'(0)$ değerini hesaplayınız.`,
        steps: [
          String.raw`$(\arctan u)' = \dfrac{u'}{1 + u^2}$ ve $(\tanh x)' = \operatorname{sech}^2 x$ kurallarını birlikte uygulayalım.`,
          String.raw`$f'(x) = \dfrac{(\tanh x)'}{1 + \tanh^2 x} = \dfrac{\operatorname{sech}^2 x}{1 + \tanh^2 x}$.`,
          String.raw`$x = 0$ değerinde $\tanh 0 = 0$ ve $\cosh 0 = 1 \implies \operatorname{sech} 0 = 1$ olur.`,
          String.raw`Yerine koyarsak $f'(0) = \dfrac{1^2}{1 + 0^2} = 1$ bulunur.`,
        ],
        finalAnswer: String.raw`$f'(0) = 1$`,
      },
      {
        id: 'ch3-t9-ex3',
        title: 'Özdeşlik ile Sadeleşen Logaritmalı Hiperbolik Türev',
        problem: String.raw`$f(x) = \ln(\sinh 3x) - \ln(\cosh 3x)$ ($x > 0$) fonksiyonu için $f'\!\left(\dfrac{\ln 2}{3}\right)$ değerini bulunuz.`,
        steps: [
          String.raw`Logaritma ve zincir kurallarıyla türev alalım: $f'(x) = \dfrac{3\cosh 3x}{\sinh 3x} - \dfrac{3\sinh 3x}{\cosh 3x}$.`,
          String.raw`Ortak paydada toplayalım: $f'(x) = \dfrac{3(\cosh^2 3x - \sinh^2 3x)}{\sinh 3x \cosh 3x}$.`,
          String.raw`$\cosh^2 3x - \sinh^2 3x = 1$ özdeşliğiyle $f'(x) = \dfrac{3}{\sinh 3x \cosh 3x}$ elde edilir.`,
          String.raw`$x = \dfrac{\ln 2}{3}$ için $3x = \ln 2$ olur: $\sinh(\ln 2) = \dfrac{e^{\ln 2} - e^{-\ln 2}}{2} = \dfrac{2 - 1/2}{2} = \dfrac{3}{4}$ ve $\cosh(\ln 2) = \dfrac{2 + 1/2}{2} = \dfrac{5}{4}$.`,
          String.raw`Yerine yazalım: $f'\!\left(\dfrac{\ln 2}{3}\right) = \dfrac{3}{(3/4)(5/4)} = \dfrac{3}{15/16} = \dfrac{16}{5}$.`,
        ],
        finalAnswer: String.raw`$f'\!\left(\dfrac{\ln 2}{3}\right) = \dfrac{16}{5}$`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t9-q1',
        difficulty: 'Temel',
        prompt: String.raw`$y = \sinh\sqrt{x}$ ($x > 0$) fonksiyonunun türevini bulunuz.`,
        hint: String.raw`$(\sinh u)' = \cosh u \cdot u'$ kuralında $u = \sqrt{x}$ alın.`,
        answer: String.raw`$y' = \dfrac{\cosh\sqrt{x}}{2\sqrt{x}}$`,
        steps: [
          String.raw`$u(x) = \sqrt{x}$ fonksiyonunun türevi $u'(x) = \dfrac{1}{2\sqrt{x}}$ olur.`,
          String.raw`Zincir kuralıyla $y' = \cosh\sqrt{x} \cdot \dfrac{1}{2\sqrt{x}} = \dfrac{\cosh\sqrt{x}}{2\sqrt{x}}$ bulunur.`,
        ],
      },
      {
        id: 'ch3-t9-q2',
        difficulty: 'Temel',
        prompt: String.raw`$y = x\sinh x - \cosh x$ fonksiyonunun türevini hesaplayınız.`,
        hint: String.raw`İlk terimde çarpım kuralını uygulayın; $(\cosh x)' = +\sinh x$ olduğuna dikkat edin.`,
        answer: String.raw`$y' = x\cosh x$`,
        steps: [
          String.raw`Çarpım kuralıyla $(x\sinh x)' = 1 \cdot \sinh x + x\cosh x$ bulunur.`,
          String.raw`İkinci terimin türevini çıkaralım: $y' = \sinh x + x\cosh x - \sinh x = x\cosh x$.`,
        ],
      },
      {
        id: 'ch3-t9-q3',
        difficulty: 'Orta',
        prompt: String.raw`$y = \coth^3(4x)$ ($x \neq 0$) fonksiyonunun türevini bulunuz.`,
        hint: String.raw`Üç katmanlı zincir kuralı: dışarıda küp, ortada $\coth$, içeride $4x$.`,
        answer: String.raw`$y' = -12\coth^2(4x)\operatorname{csch}^2(4x)$`,
        steps: [
          String.raw`Önce kuvvet kuralını uygulayalım: $y' = 3\coth^2(4x) \cdot [\coth(4x)]'$.`,
          String.raw`$[\coth(4x)]' = -\operatorname{csch}^2(4x) \cdot 4 = -4\operatorname{csch}^2(4x)$.`,
          String.raw`Çarpımı düzenleyelim: $y' = -12\coth^2(4x)\operatorname{csch}^2(4x)$.`,
        ],
      },
      {
        id: 'ch3-t9-q4',
        difficulty: 'İleri',
        prompt: String.raw`$y = \operatorname{sech}^2 x + \tanh^2 x$ fonksiyonunun türevini alarak sabit bir $c$ değerine eşit olduğunu gösteriniz ve bu $c$ sabitini bulunuz.`,
        hint: String.raw`$(\operatorname{sech} x)' = -\operatorname{sech} x \tanh x$ ve $(\tanh x)' = \operatorname{sech}^2 x$ kurallarını kullanıp ardından $x = 0$ değerini deneyin.`,
        answer: String.raw`$y' = 0$ ve $c = 1$`,
        steps: [
          String.raw`Her terimin türevini zincir kuralıyla alalım: $y' = 2\operatorname{sech} x \cdot (-\operatorname{sech} x \tanh x) + 2\tanh x \cdot \operatorname{sech}^2 x$.`,
          String.raw`Terimleri toplarsak $y' = -2\operatorname{sech}^2 x \tanh x + 2\operatorname{sech}^2 x \tanh x = 0$ çıkar.`,
          String.raw`Türev tüm $\mathbb{R}$ üzerinde sıfır olduğundan $y$ bir $c$ sabitidir. $x = 0$ koyarsak $c = \operatorname{sech}^2 0 + \tanh^2 0 = 1 + 0 = 1$ bulunur (doğrudan $1 - \tanh^2 x = \operatorname{sech}^2 x$ özdeşliğinin sonucudur).`,
        ],
      },
    ],
  },

  // =========================================================================
  // 3.10 Ters Hiperbolik Fonksiyonların Türevi
  // =========================================================================
  {
    id: 'ch3-t10',
    chapterId: 'ch3',
    number: '3.10',
    title: 'Ters Hiperbolik Fonksiyonların Türevi',
    shortSummary: String.raw`$\operatorname{arcsinh}, \operatorname{arccosh}, \operatorname{arctanh}, \operatorname{arccoth}, \operatorname{arcsech}$ ve $\operatorname{arccsch}$ türevleri ve tanım koşulları.`,
    pdfPages: 'Kitap s. 139–140',
    blocks: [
      {
        type: 'heading',
        text: 'İki Yöntem, Tek Sonuç: Ters Fonksiyon Kuralı ve Logaritmik Biçim',
      },
      {
        type: 'paragraph',
        text: String.raw`Bölüm 1.7'de ters hiperbolik fonksiyonların aslında logaritmik ifadeler olduğunu görmüştük. Dolayısıyla türevlerini bulmak için elimizde iki harika yol vardır: (1) ters fonksiyon kuralını hiperbolik özdeşliklerle birlikte kullanmak ve (2) doğrudan logaritmik biçimin türevini almak. İkisini de yaparak formüllerin birbirini nasıl doğruladığını göreceğiz.`,
      },
      {
        type: 'heading',
        text: String.raw`1. $\operatorname{arcsinh} x$ ve $\operatorname{arccosh} x$ Türevlerinin Türetilmesi`,
      },
      {
        type: 'paragraph',
        text: String.raw`Önce $y = \operatorname{arcsinh} x \iff x = \sinh y$ ($x \in \mathbb{R}$) için ters fonksiyon kuralını uygulayalım. $\cosh y = +\sqrt{1 + \sinh^2 y} = \sqrt{x^2 + 1}$ (çünkü $\cosh y \ge 1 > 0$ daima pozitiftir):`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\text{Ters fonksiyon kuralı:}\quad (\operatorname{arcsinh} x)' &= \frac{1}{(\sinh y)'} = \frac{1}{\cosh y} = \frac{1}{\sqrt{x^2 + 1}} \\[6pt]
\text{Logaritmik biçim:}\quad \left[\ln\!\left(x + \sqrt{x^2 + 1}\right)\right]' &= \frac{1 + \dfrac{x}{\sqrt{x^2 + 1}}}{x + \sqrt{x^2 + 1}} = \frac{\sqrt{x^2 + 1} + x}{\sqrt{x^2 + 1}\left(x + \sqrt{x^2 + 1}\right)} = \frac{1}{\sqrt{x^2 + 1}}
\end{aligned}`,
        caption: String.raw`Her $x \in \mathbb{R}$ için geçerlidir`,
      },
      {
        type: 'paragraph',
        text: String.raw`Şimdi $y = \operatorname{arccosh} x \iff x = \cosh y$ ($y \ge 0$, $x \ge 1$) fonksiyonuna bakalım. $y > 0$ (yani $x > 1$) iken $\sinh y = +\sqrt{\cosh^2 y - 1} = \sqrt{x^2 - 1} > 0$ olur:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\text{Ters fonksiyon kuralı:}\quad (\operatorname{arccosh} x)' &= \frac{1}{(\cosh y)'} = \frac{1}{\sinh y} = \frac{1}{\sqrt{x^2 - 1}} && (x > 1) \\[6pt]
\text{Logaritmik biçim:}\quad \left[\ln\!\left(x + \sqrt{x^2 - 1}\right)\right]' &= \frac{1 + \dfrac{x}{\sqrt{x^2 - 1}}}{x + \sqrt{x^2 - 1}} = \frac{\sqrt{x^2 - 1} + x}{\sqrt{x^2 - 1}\left(x + \sqrt{x^2 - 1}\right)} = \frac{1}{\sqrt{x^2 - 1}} && (x > 1)
\end{aligned}`,
        caption: String.raw`$x = 1$ uç noktasında payda sıfır olur; türev $x > 1$ için tanımlıdır`,
      },
      {
        type: 'heading',
        text: String.raw`2. $\operatorname{arctanh} x$ ve $\operatorname{arccoth} x$ Türevlerinin Türetilmesi`,
      },
      {
        type: 'paragraph',
        text: String.raw`Burada çok güzel bir sürpriz vardır: iki fonksiyonun tanım kümeleri tamamen ayrık olsa da ($|x| < 1$ ve $|x| > 1$), türev formülleri bire bir aynı cebirsel ifadedir! Önce $\operatorname{arctanh} x$ ($|x| < 1$) için iki yolu da gösterelim:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\text{Ters fonksiyon kuralı:}\quad (\operatorname{arctanh} x)' &= \frac{1}{\operatorname{sech}^2 y} = \frac{1}{1 - \tanh^2 y} = \frac{1}{1 - x^2} && (|x| < 1) \\[6pt]
\text{Logaritmik biçim:}\quad \left[\frac{1}{2}\ln\frac{1 + x}{1 - x}\right]' &= \frac{1}{2}\left(\frac{1}{1 + x} - \frac{-1}{1 - x}\right) = \frac{1}{2}\cdot\frac{(1 - x) + (1 + x)}{1 - x^2} = \frac{1}{1 - x^2} && (|x| < 1)
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`Şimdi $\operatorname{arccoth} x$ ($|x| > 1$) için aynı hesabı yapalım:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\text{Ters fonksiyon kuralı:}\quad (\operatorname{arccoth} x)' &= \frac{1}{-\operatorname{csch}^2 y} = \frac{1}{1 - \coth^2 y} = \frac{1}{1 - x^2} && (|x| > 1) \\[6pt]
\text{Logaritmik biçim:}\quad \left[\frac{1}{2}\ln\frac{x + 1}{x - 1}\right]' &= \frac{1}{2}\left(\frac{1}{x + 1} - \frac{1}{x - 1}\right) = \frac{1}{2}\cdot\frac{(x - 1) - (x + 1)}{x^2 - 1} = \frac{-1}{x^2 - 1} = \frac{1}{1 - x^2} && (|x| > 1)
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: String.raw`Kritik İşaret Uyarısı: Her İkisi de $\dfrac{1}{1 - x^2}$ Olur`,
        body: [
          String.raw`Bazı basımlarda (ders kitabının 139. sayfasındaki dizgi hatası gibi) $(\operatorname{arctanh} x)'$ için $\frac{1}{x^2 - 1}$ yazıldığı görülür. Bunu tek saniyede artanlık-azalanlık testiyle yakalayabilirsiniz:`,
          String.raw`$y = \operatorname{arctanh} x$ fonksiyonu $(-1, 1)$ aralığında kesin artandır, bu yüzden türevi pozitif olmalıdır. Gerçekten de $|x| < 1$ iken $1 - x^2 > 0$ olduğundan $\frac{1}{1 - x^2} > 0$ çıkar.`,
          String.raw`$y = \operatorname{arccoth} x$ fonksiyonu ise $(-\infty, -1)$ ve $(1, \infty)$ aralıklarında kesin azalandır; $|x| > 1$ iken $1 - x^2 < 0$ olduğundan $\frac{1}{1 - x^2} < 0$ tam olarak doğru işareti verir.`,
        ],
      },
      {
        type: 'heading',
        text: String.raw`3. $\operatorname{arcsech} x$ ve $\operatorname{arccsch} x$ Türevlerinin Türetilmesi`,
      },
      {
        type: 'paragraph',
        text: String.raw`$y = \operatorname{arcsech} x$ için temel aralık $y \ge 0$ ve $0 < x \le 1$ alınır. $0 < x < 1$ ($y > 0$) için $\tanh y = +\sqrt{1 - \operatorname{sech}^2 y} = \sqrt{1 - x^2} > 0$ olur:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(\operatorname{arcsech} x)' &= \frac{1}{-\operatorname{sech} y \tanh y} = -\frac{1}{x\sqrt{1 - x^2}} && (0 < x < 1) \\[6pt]
\text{Logaritmik doğrulama:}\quad \left[\ln\frac{1 + \sqrt{1 - x^2}}{x}\right]' &= \frac{\dfrac{-x}{\sqrt{1 - x^2}}}{1 + \sqrt{1 - x^2}} - \frac{1}{x} = \frac{-x^2 - \sqrt{1 - x^2} - (1 - x^2)}{x\sqrt{1 - x^2}\left(1 + \sqrt{1 - x^2}\right)} = -\frac{1}{x\sqrt{1 - x^2}}
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`$y = \operatorname{arccsch} x$ fonksiyonu ise tüm $x \neq 0$ değerlerinde kesin azalandır! $\coth y = \operatorname{sgn}(x)\sqrt{1 + \operatorname{csch}^2 y} = \frac{|x|}{x}\sqrt{1 + x^2}$ olduğundan $x \cdot \coth y = |x|\sqrt{1 + x^2}$ pozitif çıkar ve paydada mutlak değer belirir:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(\operatorname{arccsch} x)' &= \frac{1}{-\operatorname{csch} y \coth y} = -\frac{1}{|x|\sqrt{1 + x^2}} && (x \neq 0) \\[4pt]
x > 0 \text{ ise } |x| = x \implies (\operatorname{arccsch} x)' &= -\frac{1}{x\sqrt{1 + x^2}}
\end{aligned}`,
        caption: String.raw`$x < 0$ için de türevin negatif kalmasını sağlayan $|x|$ çarpanına dikkat ediniz`,
      },
      {
        type: 'heading',
        text: 'Tüm Ters Hiperbolik Türevler ve Tanım Kümeleri',
      },
      {
        type: 'table',
        caption: 'Ters hiperbolik fonksiyonların logaritmik biçimleri, türevleri ve türevlenebilirlik aralıkları',
        headers: ['Fonksiyon', 'Logaritmik Biçim', 'Türev', 'Türevlenebilir Olduğu Bölge'],
        rows: [
          [String.raw`$\operatorname{arcsinh} x$`, String.raw`$\ln\!\left(x + \sqrt{x^2+1}\right)$`, String.raw`$\dfrac{1}{\sqrt{x^2 + 1}}$`, String.raw`$x \in \mathbb{R}$`],
          [String.raw`$\operatorname{arccosh} x$`, String.raw`$\ln\!\left(x + \sqrt{x^2-1}\right)$`, String.raw`$\dfrac{1}{\sqrt{x^2 - 1}}$`, String.raw`$x > 1$`],
          [String.raw`$\operatorname{arctanh} x$`, String.raw`$\dfrac{1}{2}\ln\dfrac{1+x}{1-x}$`, String.raw`$\dfrac{1}{1 - x^2}$`, String.raw`$|x| < 1$`],
          [String.raw`$\operatorname{arccoth} x$`, String.raw`$\dfrac{1}{2}\ln\dfrac{x+1}{x-1}$`, String.raw`$\dfrac{1}{1 - x^2}$`, String.raw`$|x| > 1$`],
          [String.raw`$\operatorname{arcsech} x$`, String.raw`$\ln\dfrac{1+\sqrt{1-x^2}}{x}$`, String.raw`$-\dfrac{1}{x\sqrt{1 - x^2}}$`, String.raw`$0 < x < 1$`],
          [String.raw`$\operatorname{arccsch} x$`, String.raw`$\ln\!\left(\dfrac{1}{x} + \dfrac{\sqrt{1+x^2}}{|x|}\right)$`, String.raw`$-\dfrac{1}{|x|\sqrt{1 + x^2}}$`, String.raw`$x \neq 0$`],
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Ters Trigonometrik Türevlerle Kısa Karşılaştırma',
        body: [
          String.raw`$\arcsin x \leftrightarrow \dfrac{1}{\sqrt{1 - x^2}}$ iken $\operatorname{arcsinh} x \leftrightarrow \dfrac{1}{\sqrt{x^2 + 1}}$ ve $\operatorname{arccosh} x \leftrightarrow \dfrac{1}{\sqrt{x^2 - 1}}$ olur. Benzer şekilde $\arctan x \leftrightarrow \dfrac{1}{1 + x^2}$ iken $\operatorname{arctanh} x \leftrightarrow \dfrac{1}{1 - x^2}$ biçimindedir: yani paydadaki işaret değişimi tam olarak trigonometrikten hiperboliğe geçerken $\cos^2 + \sin^2 = 1$ yerine $\cosh^2 - \sinh^2 = 1$ gelmesinin sonucudur.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t10-ex1',
        title: String.raw`Mutlak Değerin Önem Kazandığı Örnek: $\operatorname{arcsinh}(\tan x)$`,
        problem: String.raw`$y = \operatorname{arcsinh}(\tan x)$ ($\cos x \neq 0$) fonksiyonunun türevini bulup en sade biçime getiriniz.`,
        steps: [
          String.raw`Zincir kuralıyla $u(x) = \tan x$ için $(\operatorname{arcsinh} u)' = \dfrac{u'}{\sqrt{u^2 + 1}}$ uygulayalım.`,
          String.raw`$u'(x) = \sec^2 x = 1 + \tan^2 x$ olduğundan $y' = \dfrac{1 + \tan^2 x}{\sqrt{1 + \tan^2 x}} = \sqrt{1 + \tan^2 x}$ olur.`,
          String.raw`$1 + \tan^2 x = \dfrac{1}{\cos^2 x}$ özdeşliğini yazalım: $y' = \sqrt{\dfrac{1}{\cos^2 x}} = \dfrac{1}{\sqrt{\cos^2 x}}$.`,
          String.raw`Karekök her zaman negatif olmayan değeri verdiği için $\sqrt{\cos^2 x} = |\cos x|$ yazılır: $y' = \dfrac{1}{|\cos x|} = |\sec x|$.`,
        ],
        finalAnswer: String.raw`$y' = \dfrac{1}{|\cos x|} = |\sec x|$`,
      },
      {
        id: 'ch3-t10-ex2',
        title: String.raw`Noktada Türev ve Logaritmik Değer: $x^2 \operatorname{arccsch}(x^2)$`,
        problem: String.raw`$f(x) = x^2 \operatorname{arccsch}(x^2)$ ($x \neq 0$) fonksiyonu için $f'(1)$ değerini hesaplayınız.`,
        steps: [
          String.raw`Her $x \neq 0$ için $x^2 > 0$ olduğundan $|x^2| = x^2$ alınır. Çarpım ve zincir kuralını uygulayalım:`,
          String.raw`$f'(x) = 2x \operatorname{arccsch}(x^2) + x^2 \cdot \left(-\dfrac{1}{x^2\sqrt{1 + (x^2)^2}}\right) \cdot 2x$.`,
          String.raw`$x^2$ çarpanları sadeleşir ve $2x$ ortak çarpanına alabiliriz: $f'(x) = 2x\left[\operatorname{arccsch}(x^2) - \dfrac{1}{\sqrt{1 + x^4}}\right]$.`,
          String.raw`$x = 1$ koyalım: $f'(1) = 2\left(\operatorname{arccsch} 1 - \dfrac{1}{\sqrt{2}}\right)$.`,
          String.raw`Logaritmik biçimden ($x > 0$ için $\operatorname{arccsch} x = \ln\dfrac{1+\sqrt{1+x^2}}{x}$) $\operatorname{arccsch} 1 = \ln(1 + \sqrt{2})$ elde edilir.`,
          String.raw`Yerine yazıp düzenleyelim: $f'(1) = 2\ln(1 + \sqrt{2}) - \dfrac{2}{\sqrt{2}} = \ln\!\bigl((1 + \sqrt{2})^2\bigr) - \sqrt{2} = \ln(3 + 2\sqrt{2}) - \sqrt{2}$.`,
        ],
        finalAnswer: String.raw`$f'(1) = \ln(3 + 2\sqrt{2}) - \sqrt{2}$`,
      },
      {
        id: 'ch3-t10-ex3',
        title: String.raw`Çarpım Kuralı ve İşaret Kontrolü: $(1 - x)\operatorname{arctanh} x$`,
        problem: String.raw`$f(x) = (1 - x)\operatorname{arctanh} x$ ($|x| < 1$) fonksiyonu için $f'(0)$ değerini bulunuz.`,
        steps: [
          String.raw`$|x| < 1$ aralığında $(\operatorname{arctanh} x)' = \dfrac{1}{1 - x^2}$ (pozitif!) olduğunu kullanalım.`,
          String.raw`Çarpım kuralıyla $f'(x) = (-1)\operatorname{arctanh} x + (1 - x) \cdot \dfrac{1}{1 - x^2}$.`,
          String.raw`$1 - x^2 = (1 - x)(1 + x)$ çarpanlara ayırmasıyla $(1 - x)$ sadeleşir: $f'(x) = -\operatorname{arctanh} x + \dfrac{1}{1 + x}$.`,
          String.raw`$x = 0$ yazarsak $\operatorname{arctanh} 0 = 0$ olduğundan $f'(0) = 0 + \dfrac{1}{1 + 0} = 1$ bulunur.`,
          String.raw`Sağlama: $x = 0$ civarında $\operatorname{arctanh} x \approx x$ olduğundan $f(x) \approx (1 - x)x = x - x^2$; bu eğrinin orijindeki eğimi gerçekten $+1$'dir.`,
        ],
        finalAnswer: String.raw`$f'(0) = 1$`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t10-q1',
        difficulty: 'Temel',
        prompt: String.raw`$y = \operatorname{arcsinh}(2x)$ fonksiyonunun türevini bulunuz.`,
        hint: String.raw`$u(x) = 2x$ için $\dfrac{u'}{\sqrt{u^2 + 1}}$ formülünü kullanın.`,
        answer: String.raw`$y' = \dfrac{2}{\sqrt{4x^2 + 1}}$`,
        steps: [
          String.raw`$u(x) = 2x$ için $u'(x) = 2$ ve $u^2 + 1 = 4x^2 + 1$ olur.`,
          String.raw`Zincir kuralıyla $y' = \dfrac{2}{\sqrt{4x^2 + 1}}$ ($x \in \mathbb{R}$) elde edilir.`,
        ],
      },
      {
        id: 'ch3-t10-q2',
        difficulty: 'Orta',
        prompt: String.raw`$y = \operatorname{arccosh}(x^2)$ ($|x| > 1$) fonksiyonunun türevini hesaplayınız.`,
        hint: String.raw`$u(x) = x^2 > 1$ koşulu $|x| > 1$ olduğunda sağlanır; $u' = 2x$ olur.`,
        answer: String.raw`$y' = \dfrac{2x}{\sqrt{x^4 - 1}}$`,
        steps: [
          String.raw`Türevlenebilirlik için $x^2 > 1 \iff |x| > 1$ gerekir.`,
          String.raw`Zincir kuralıyla $y' = \dfrac{(x^2)'}{\sqrt{(x^2)^2 - 1}} = \dfrac{2x}{\sqrt{x^4 - 1}}$ bulunur.`,
        ],
      },
      {
        id: 'ch3-t10-q3',
        difficulty: 'Orta',
        prompt: String.raw`$y = \operatorname{arctanh}(\cos x)$ ($x \neq k\pi$, $k \in \mathbb{Z}$) fonksiyonunun türevini bulup en sade biçimde yazınız.`,
        hint: String.raw`$(\operatorname{arctanh} u)' = \dfrac{u'}{1 - u^2}$ kullanın ve $1 - \cos^2 x = \sin^2 x$ özdeşliğiyle sadeleştirin.`,
        answer: String.raw`$y' = -\csc x$`,
        steps: [
          String.raw`$x \neq k\pi$ iken $|\cos x| < 1$ olduğundan fonksiyon tanımlı ve türevlenebilirdir.`,
          String.raw`Zincir kuralıyla $y' = \dfrac{(\cos x)'}{1 - \cos^2 x} = \dfrac{-\sin x}{\sin^2 x} = -\dfrac{1}{\sin x} = -\csc x$.`,
          String.raw`İşaret kontrolü: $(0, \pi)$ üzerinde $\cos x$ azalır, $\operatorname{arctanh}$ artandır; bileşke azalan olmalıdır ve $-\csc x < 0$ bunu doğrular.`,
        ],
      },
      {
        id: 'ch3-t10-q4',
        difficulty: 'İleri',
        prompt: String.raw`$0 < x < 1$ aralığında $y = \operatorname{arccosh}(x^2 + 1) + \operatorname{arctanh} x$ fonksiyonunun türevini bulup en sade biçime getiriniz.`,
        hint: String.raw`İlk terimin paydasında $(x^2 + 1)^2 - 1 = x^4 + 2x^2 = x^2(x^2 + 2)$ çarpanlara ayırmasını yapın; $x > 0$ olduğu için $\sqrt{x^2} = x$ olur.`,
        answer: String.raw`$y' = \dfrac{2}{\sqrt{x^2 + 2}} + \dfrac{1}{1 - x^2}$`,
        steps: [
          String.raw`İlk terim için $x^2 + 1 > 1$ ($x \neq 0$) ve ikinci terim için $|x| < 1$ gerekir; verilen $0 < x < 1$ aralığında ikisi de sağlanır.`,
          String.raw`İlk terimin türevi: $\dfrac{(x^2 + 1)'}{\sqrt{(x^2 + 1)^2 - 1}} = \dfrac{2x}{\sqrt{x^4 + 2x^2}} = \dfrac{2x}{|x|\sqrt{x^2 + 2}}$.`,
          String.raw`$x > 0$ olduğundan $|x| = x$ alınıp sadeleştirilir: $\dfrac{2}{\sqrt{x^2 + 2}}$. (Not: $-1 < x < 0$ için bu terim $-\dfrac{2}{\sqrt{x^2 + 2}}$ olur.)`,
          String.raw`İkinci terimin türevi $(\operatorname{arctanh} x)' = \dfrac{1}{1 - x^2}$ eklenince $y' = \dfrac{2}{\sqrt{x^2 + 2}} + \dfrac{1}{1 - x^2}$ bulunur.`,
        ],
      },
    ],
  },
];
