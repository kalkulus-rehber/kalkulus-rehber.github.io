import type { TopicContent } from '../../types/curriculum';

export const CH03A_TOPICS: TopicContent[] = [
  {
    id: 'ch3-t1',
    chapterId: 'ch3',
    number: '3.1',
    title: 'Türev Kavramı',
    shortSummary:
      'Fark bölümü, teğet eğimi, sağ-sol türev ve türevlenebilirliğin süreklilikle ilişkisi.',
    pdfPages: 'Kitap s. 113–116',
    blocks: [
      {
        type: 'heading',
        text: 'Ortalama Değişimden Anlık Değişim Oranına',
      },
      {
        type: 'paragraph',
        text: String.raw`Bir otomobilin 2 saatte 160 km yol alması, ortalama hızının 80 km/sa olduğunu söyler; ancak yolun herhangi bir anında göstergenin kaçı gösterdiğini tek başına vermez. Türev, tam olarak "o andaki" değişim hızını ölçmek için geliştirilmiştir. Fizikte anlık hız ve ivme, geometride bir eğriye çizilen teğetin eğimi, kimyada tepkime hızı ve ekonomide marjinal maliyet aynı limit fikrine dayanır.`,
      },
      {
        type: 'paragraph',
        text: String.raw`$y = f(x)$ fonksiyonu $a$ noktasının bir komşuluğunda tanımlı olsun. Girdiyi $a$ değerinden $x = a + h$ değerine (burada $h = \Delta x$ artışıdır) taşıdığımızda çıktıdaki değişim $\Delta y = f(a+h) - f(a)$ olur. Çıktı değişiminin girdi değişimine oranı ortalama değişim oranını (fark bölümünü) verir:`,
      },
      {
        type: 'formula',
        latex: String.raw`\frac{\Delta y}{\Delta x} = \frac{f(a+h) - f(a)}{h} = \frac{f(x) - f(a)}{x - a}`,
        caption: String.raw`$P(a, f(a))$ ve $Q(a+h, f(a+h))$ noktalarından geçen kiriş doğrusunun eğimi`,
      },
      {
        type: 'paragraph',
        text: String.raw`Örneğin $f(x) = 2x + 3$ doğrusal fonksiyonu için $\frac{f(x+h)-f(x)}{h} = \frac{2h}{h} = 2$ sabitidir; yani doğru her yerde aynı eğimle yükselir. Buna karşılık $g(x) = x^2$ parabolünde $\frac{g(x+h)-g(x)}{h} = \frac{2xh + h^2}{h} = 2x + h$ bulunur. Burada oran hem $x$ noktasına hem de $h$ adımına bağlıdır. Adım küçülüp $h \to 0$ olduğunda $Q$ noktası eğri boyunca $P$ noktasına yaklaşır, kiriş doğruları teğet doğrusuna döner ve $2x + h \to 2x$ anlık eğimi elde edilir.`,
      },
      {
        type: 'diagram',
        diagramId: 'secant-to-tangent-and-corner',
        caption: String.raw`Solda $h \to 0$ iken kiriş doğrusunun teğete yaklaşması; sağda ise $f(x) = |x|$ eğrisinin $x = 0$ köşesinde sağ ve sol eğimlerin uyuşmaması.`,
      },
      {
        type: 'heading',
        text: 'Türevin Limit Tanımı ve Gösterimleri',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: String.raw`Tanım 3.1 — Bir Noktada Türev`,
        body: [
          String.raw`$A \subset \mathbb{R}$, $a \in A$ (açık bir komşuluk içeren) ve $f : A \to \mathbb{R}$ bir fonksiyon olsun. Aşağıdaki eşdeğer limitlerden biri sonlu olarak varsa $f$ fonksiyonu $a$ noktasında türevlenebilirdir (diferansiyellenebilirdir) denir ve bu limite $f$'nin $a$ noktasındaki türevi denir.`,
          String.raw`Türev $f'(a)$, $\left.\dfrac{df}{dx}\right|_{x=a}$, $\left.\dfrac{dy}{dx}\right|_{x=a}$ veya $Df(a)$ sembolleriyle gösterilir. Türev bulunabiliyorsa $y = f(x)$ eğrisine $(a, f(a))$ noktasında çizilen teğetin denklemi $y - f(a) = f'(a)(x - a)$ olur.`,
        ],
        latex: String.raw`f'(a) = \lim_{x \to a} \frac{f(x) - f(a)}{x - a} = \lim_{h \to 0} \frac{f(a+h) - f(a)}{h}`,
      },
      {
        type: 'paragraph',
        text: String.raw`İkinci biçim, birincide $x = a + h$ değişken dönüşümü yapılarak elde edilir; $x \to a$ olması $h \to 0$ olmasına karşılık gelir. Polinom veya köklü ifadelerde $x \to a$ biçimi çarpanlara ayırmayı kolaylaştırırken, toplam-fark özdeşliği gerektiren trigonometrik ya da genel kural ispatlarında $h \to 0$ biçimi daha pratiktir. Türevi $a$'nın bir fonksiyonu olarak düşündüğümüzde $f'(x)$ türev fonksiyonunu elde ederiz.`,
      },
      {
        type: 'heading',
        text: 'Sağ ve Sol Taraflı Türevler',
      },
      {
        type: 'paragraph',
        text: String.raw`Parçalı, mutlak değer veya tam değer fonksiyonlarında $a$ noktasının sağında ve solunda farklı formüller geçerlidir. Bu nedenle fark bölümünün limitini iki taraftan ayrı ayrı incelemek gerekir:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
f'_+(a) &= \lim_{x \to a^+} \frac{f(x) - f(a)}{x - a} = \lim_{h \to 0^+} \frac{f(a+h) - f(a)}{h} && \text{(sağ türev)} \\[6pt]
f'_-(a) &= \lim_{x \to a^-} \frac{f(x) - f(a)}{x - a} = \lim_{h \to 0^-} \frac{f(a+h) - f(a)}{h} && \text{(sol türev)}
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: String.raw`Teorem 3.1 — Türevin Varlık Şartı`,
        body: [
          String.raw`Bir $f$ fonksiyonunun $a$ noktasında türevlenebilir olması için gerek ve yeter şart, $f'_+(a)$ ve $f'_-(a)$ tek taraflı türevlerinin her ikisinin de sonlu olarak var olması ve birbirine eşit olmasıdır: $f'_+(a) = f'_-(a)$.`,
          String.raw`Geometrik olarak bu şart, eğrinin $a$ noktasına soldan ve sağdan aynı teğet eğimiyle gelmesini, yani grafikte keskin bir kırılma ya da düşey teğet bulunmamasını ifade eder.`,
        ],
      },
      {
        type: 'heading',
        text: 'Türevlenebilirlik ve Süreklilik İlişkisi',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: String.raw`Teorem 3.2 — Türevlenebilirlik Sürekliliği Gerektirir`,
        body: [
          String.raw`$f : A \to \mathbb{R}$ fonksiyonu $a \in A$ noktasında türevlenebilir ise aynı $a$ noktasında süreklidir.`,
          String.raw`Karşıt-ters önerme (Sonuç 3.1): Bir fonksiyon bir noktada süreksiz ise o noktada kesinlikle türevlenebilir değildir.`,
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`İspat oldukça temizdir. $x \neq a$ için $g(x) = \dfrac{f(x) - f(a)}{x - a}$ yardımcı fonksiyonunu tanımlayalım. $f$ fonksiyonu $a$ noktasında türevli olduğundan $\lim_{x \to a} g(x) = f'(a)$ sonlu limiti mevcuttur. Öte yandan $x \neq a$ iken $f(x) - f(a) = (x - a)\,g(x)$ özdeşliği sağlanır. Şimdi $x \to a$ limitini alalım:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\lim_{x \to a} \bigl(f(x) - f(a)\bigr) &= \lim_{x \to a} \bigl[(x - a)\,\frac{f(x) - f(a)}{x - a}\bigr] \\
&= \left(\lim_{x \to a} (x - a)\right) \cdot \left(\lim_{x \to a} \frac{f(x) - f(a)}{x - a}\right) \\
&= 0 \cdot f'(a) = 0
\end{aligned}`,
        caption: String.raw`Dolayısıyla $\lim_{x \to a} f(x) = f(a)$ olur; bu da $a$ noktasında sürekliliğin tanımıdır.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Peki tersi doğru mudur? Bir fonksiyonun sürekli olması türevlenebilir olmasını garantilemez. Sürekliliğin yetersiz kaldığı üç klasik geometrik engeli ve bir de şaşırtıcı biçimde türevin var olduğu iki örneği yan yana görelim:`,
      },
      {
        type: 'table',
        headers: ['Fonksiyon', 'İncelenen nokta', 'Sürekli mi?', 'Türevli mi?', 'Gerekçe'],
        rows: [
          [String.raw`$f(x) = |x|$`, String.raw`$x = 0$`, 'Evet', 'Hayır', String.raw`Köşe noktası: $f'_+(0) = 1 \neq -1 = f'_-(0)$`],
          [String.raw`$f(x) = \sqrt[3]{x}$`, String.raw`$x = 0$`, 'Evet', 'Hayır', String.raw`Düşey teğet: $\lim_{x \to 0} \frac{x^{1/3}}{x} = \lim_{x \to 0} x^{-2/3} = +\infty$`],
          [String.raw`$f(x) = [\![x]\!]$`, String.raw`$x = 2$`, 'Hayır', 'Hayır', String.raw`Sıçrama süreksizliği: $f'_+(2) = 0$, $f'_-(2) = +\infty$`],
          [String.raw`$f(x) = x|x|$`, String.raw`$x = 0$`, 'Evet', String.raw`Evet ($0$)`, String.raw`$\frac{x|x|}{x} = |x| \to 0$; mutlak değer $x$ çarpanıyla yumuşar`],
          [String.raw`$f(x) = x^2\sin\!\left(\frac{1}{x}\right),\ f(0)=0$`, String.raw`$x = 0$`, 'Evet', String.raw`Evet ($0$)`, String.raw`$x\sin(1/x)$ sıkıştırma teoremiyle $0$'a gider`],
        ],
        caption: String.raw`Süreklilik ile türevlenebilirlik arasındaki farkı özetleyen temel örnekler.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Sık Yapılan Hata: Mutlak Değer Görünce Doğrudan Türevsiz Demek',
        body: [
          String.raw`$|x|$ fonksiyonu $x = 0$'da türevsizdir diye $x|x|$ veya $|x|^3$ ifadelerinin de türevsiz olduğu varsayılmamalıdır. Mutlak değerin dışındaki çarpanlar $x = 0$'daki köşeyi düzleştirebilir. Parçalı ya da mutlak değerli bir ifadede her zaman fark bölümünün sağ ve sol limitini kontrol edin.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t1-we1',
        title: String.raw`Tanımdan Türev ve Teğet Doğrusu: $f(x) = x^3 + 2x$`,
        problem: String.raw`$f(x) = x^3 + 2x$ fonksiyonunun $a = 1$ noktasındaki türevini limit tanımıyla hesaplayınız ve bu noktadaki teğet doğrusunun denklemini yazınız.`,
        steps: [
          String.raw`Önce $f(1) = 1^3 + 2(1) = 3$ değerini bulup $f'(1) = \lim_{x \to 1} \frac{f(x) - f(1)}{x - 1}$ tanımını yazalım: $\lim_{x \to 1} \frac{x^3 + 2x - 3}{x - 1}$.`,
          String.raw`$x = 1$ pay ve paydayı sıfır yaptığından polinom bölmesiyle payı çarpanlara ayıralım: $x^3 + 2x - 3 = (x - 1)(x^2 + x + 3)$. (Kontrol: $(x-1)(x^2+x+3) = x^3 + x^2 + 3x - x^2 - x - 3 = x^3 + 2x - 3$.)`,
          String.raw`$x \neq 1$ komşuluğunda $(x - 1)$ çarpanını sadeleştirelim ve limiti alalım: $f'(1) = \lim_{x \to 1} (x^2 + x + 3) = 1 + 1 + 3 = 5$.`,
          String.raw`Eğri $(1, 3)$ noktasından geçer ve teğetin eğimi $m = f'(1) = 5$'tir. Nokta-eğim formülüyle teğet doğrusu $y - 3 = 5(x - 1)$, yani $y = 5x - 2$ bulunur.`,
        ],
        finalAnswer: String.raw`$f'(1) = 5$, teğet doğrusu: $y = 5x - 2$`,
      },
      {
        id: 'ch3-t1-we2',
        title: String.raw`Sürekli İki Fonksiyonun Karşılaştırması: $x|x|$ ve $x[\![x]\!]$`,
        problem: String.raw`$f(x) = x|x|$ ve $g(x) = x[\![x]\!]$ fonksiyonlarının $x = 0$ noktasında sürekli ve türevli olup olmadıklarını inceleyiniz.`,
        steps: [
          String.raw`$f$ için: $f(0) = 0$ ve $\lim_{x \to 0} x|x| = 0$ olduğundan $f$ süreklidir. Fark bölümü $\lim_{x \to 0} \frac{x|x| - 0}{x - 0} = \lim_{x \to 0} |x| = 0$ bulunur. Sağ ve sol limitler aynı ($0$) olduğundan $f'(0) = 0$ vardır.`,
          String.raw`$g$ için süreklilik: $g(0) = 0$. $x \to 0^+$ iken $[\![x]\!] = 0$ olduğundan $g(x) = 0 \to 0$; $x \to 0^-$ iken $[\![x]\!] = -1$ olduğundan $g(x) = -x \to 0$. Dolayısıyla $g$ fonksiyonu $x = 0$'da süreklidir.`,
          String.raw`$g$ için sağ türev: $g'_+(0) = \lim_{x \to 0^+} \frac{x[\![x]\!] - 0}{x - 0} = \lim_{x \to 0^+} [\![x]\!] = \lim_{x \to 0^+} 0 = 0$.`,
          String.raw`$g$ için sol türev: $g'_-(0) = \lim_{x \to 0^-} \frac{x[\![x]\!] - 0}{x - 0} = \lim_{x \to 0^-} [\![x]\!] = \lim_{x \to 0^-} (-1) = -1$.`,
          String.raw`$g'_+(0) = 0 \neq -1 = g'_-(0)$ olduğundan $g$ sürekli olmasına rağmen $x = 0$ noktasında türevlenebilir değildir.`,
        ],
        finalAnswer: String.raw`$f$ sürekli ve $f'(0) = 0$; $g$ sürekli fakat $g'(0)$ yoktur.`,
      },
      {
        id: 'ch3-t1-we3',
        title: String.raw`Sıkıştırma Teoremi ile Türev: $x^2 \sin(1/x)$`,
        problem: String.raw`$f(x) = \begin{cases} x^2 \sin(1/x), & x \neq 0 \\ 0, & x = 0 \end{cases}$ fonksiyonunun $x = 0$ noktasındaki türevini hesaplayınız.`,
        steps: [
          String.raw`Doğrudan türev tanımını $a = 0$ için yazalım: $f'(0) = \lim_{x \to 0} \frac{f(x) - f(0)}{x - 0} = \lim_{x \to 0} \frac{x^2\sin(1/x) - 0}{x} = \lim_{x \to 0} x\sin\!\left(\frac{1}{x}\right)$.`,
          String.raw`$\lim_{x \to 0} \sin(1/x)$ limiti mevcut değildir; bu nedenle limitlerin çarpım kuralını uygulayamayız.`,
          String.raw`Bunun yerine her $x \neq 0$ için $|\sin(1/x)| \le 1$ eşitsizliğini kullanalım: $0 \le \left|x\sin\!\left(\frac{1}{x}\right)\right| \le |x|$, yani $-|x| \le x\sin\!\left(\frac{1}{x}\right) \le |x|$.`,
          String.raw`$\lim_{x \to 0} (-|x|) = 0$ ve $\lim_{x \to 0} |x| = 0$ olduğundan Sıkıştırma Teoremi gereği $\lim_{x \to 0} x\sin(1/x) = 0$ bulunur. Böylece $f'(0) = 0$ vardır (dolayısıyla $f$ aynı noktada süreklidir de).`,
        ],
        finalAnswer: String.raw`$f'(0) = 0$`,
      },
      {
        id: 'ch3-t1-we4',
        title: String.raw`Simetrik ve Ölçekli Fark Bölümleri`,
        problem: String.raw`$f$ fonksiyonu $x = 1$ noktasında türevlenebilir ve $f'(1) = 3$ olduğuna göre, $\lim_{h \to 0} \frac{f(1+h) - f(1-h)}{h}$ ve $\lim_{h \to 0} \frac{f(1+3h) - f(1)}{h}$ limitlerini hesaplayınız.`,
        steps: [
          String.raw`İlk limit için paya $f(1)$ ekleyip çıkaralım: $\frac{f(1+h) - f(1-h)}{h} = \frac{f(1+h) - f(1)}{h} + \frac{f(1) - f(1-h)}{h}$.`,
          String.raw`Birinci terimin limiti tanım gereği $f'(1)$'dir. İkinci terimde $u = -h$ değişken dönüşümü yapalım ($h \to 0$ iken $u \to 0$): $\frac{f(1) - f(1+u)}{-u} = \frac{f(1+u) - f(1)}{u} \to f'(1)$.`,
          String.raw`Dikkat: $\frac{f(1-h)-f(1)}{h}$ ifadesini doğrudan $+f'(1)$ sanıp $f'(1) - f'(1) = 0$ yazmak çok sık yapılan bir işaret hatasıdır. Doğru toplam $f'(1) + f'(1) = 2f'(1) = 2(3) = 6$'dır.`,
          String.raw`İkinci limit için pay ve paydayı $3$ ile genişletelim: $\lim_{h \to 0} 3 \cdot \frac{f(1+3h) - f(1)}{3h}$. Burada $v = 3h \to 0$ alırsak sonuç $3f'(1) = 3(3) = 9$ olur.`,
        ],
        finalAnswer: String.raw`$6$ ve $9$`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t1-q1',
        difficulty: 'Temel',
        prompt: String.raw`$f(x) = \sqrt{x}$ fonksiyonunun $a = 4$ noktasındaki türevini limit tanımıyla bulunuz.`,
        hint: String.raw`$\frac{\sqrt{x} - 2}{x - 4}$ kesrinde paydayı $(\sqrt{x} - 2)(\sqrt{x} + 2)$ olarak çarpanlara ayırın.`,
        answer: String.raw`$f'(4) = \frac{1}{4}$`,
        steps: [
          String.raw`$f'(4) = \lim_{x \to 4} \frac{\sqrt{x} - \sqrt{4}}{x - 4} = \lim_{x \to 4} \frac{\sqrt{x} - 2}{x - 4}$ yazalım.`,
          String.raw`Paydayı iki kare farkıyla açalım: $x - 4 = (\sqrt{x} - 2)(\sqrt{x} + 2)$.`,
          String.raw`Sadeleştirip limiti alalım: $\lim_{x \to 4} \frac{1}{\sqrt{x} + 2} = \frac{1}{2 + 2} = \frac{1}{4}$.`,
        ],
      },
      {
        id: 'ch3-t1-q2',
        difficulty: 'Temel',
        prompt: String.raw`$f(x) = |x - 3|$ fonksiyonunun $x = 3$ noktasında sürekli ve türevli olup olmadığını gerekçelendiriniz.`,
        hint: String.raw`$x > 3$ ve $x < 3$ için $|x - 3|$ ifadesini mutlak değer dışına çıkarıp sağ ve sol türevleri karşılaştırın.`,
        answer: String.raw`Süreklidir fakat $x = 3$'te türevi yoktur.`,
        steps: [
          String.raw`$f(3) = 0$ ve $\lim_{x \to 3} |x - 3| = 0$ olduğundan $f$, $x = 3$'te süreklidir.`,
          String.raw`Sağ türev: $f'_+(3) = \lim_{x \to 3^+} \frac{|x-3|}{x-3} = \lim_{x \to 3^+} \frac{x-3}{x-3} = 1$.`,
          String.raw`Sol türev: $f'_-(3) = \lim_{x \to 3^-} \frac{|x-3|}{x-3} = \lim_{x \to 3^-} \frac{-(x-3)}{x-3} = -1$.`,
          String.raw`$f'_+(3) \neq f'_-(3)$ olduğundan $x = 3$ köşe noktasında türev yoktur.`,
        ],
      },
      {
        id: 'ch3-t1-q3',
        difficulty: 'Orta',
        prompt: String.raw`$f(x) = x^5$ fonksiyonunun $x = 1$ noktasındaki türevini limit tanımıyla hesaplayınız.`,
        hint: String.raw`$x^5 - 1 = (x - 1)(x^4 + x^3 + x^2 + x + 1)$ özdeşliğini kullanın.`,
        answer: String.raw`$f'(1) = 5$`,
        steps: [
          String.raw`$f'(1) = \lim_{x \to 1} \frac{x^5 - 1}{x - 1}$ yazalım.`,
          String.raw`Özdeşlikle çarpanlara ayırıp $(x - 1)$'leri sadeleştirelim: $\lim_{x \to 1} (x^4 + x^3 + x^2 + x + 1)$.`,
          String.raw`$x = 1$ yerine koyunca $1 + 1 + 1 + 1 + 1 = 5$ elde edilir.`,
        ],
      },
      {
        id: 'ch3-t1-q4',
        difficulty: 'Orta',
        prompt: String.raw`$f(x) = [\![x^2]\!]$ fonksiyonunun $x = 0$ noktasındaki türevini (varsa) bulunuz.`,
        hint: String.raw`$-1 < x < 1$ aralığında $x^2$ değerinin hangi aralıkta kaldığına dikkat edin.`,
        answer: String.raw`$f'(0) = 0$`,
        steps: [
          String.raw`$f(0) = [\![0]\!] = 0$ olur.`,
          String.raw`$0$ noktasının $(-1, 1)$ delinmiş komşuluğundaki her $x$ için $0 < x^2 < 1$ sağlanır, dolayısıyla $[\![x^2]\!] = 0$'dır.`,
          String.raw`Bu nedenle $f'(0) = \lim_{x \to 0} \frac{[\![x^2]\!] - 0}{x - 0} = \lim_{x \to 0} \frac{0}{x} = \lim_{x \to 0} 0 = 0$ bulunur.`,
        ],
      },
      {
        id: 'ch3-t1-q5',
        difficulty: 'İleri',
        prompt: String.raw`$g$ fonksiyonu $g(0) = g'(0) = 0$ koşulunu sağlıyor olsun. $f(x) = \begin{cases} g(x)\cos(1/x), & x \neq 0 \\ 0, & x = 0 \end{cases}$ biçiminde tanımlı $f$ fonksiyonunun $x = 0$'da türevlenebilir olduğunu ve $f'(0) = 0$ olduğunu gösteriniz.`,
        hint: String.raw`$\left|\frac{f(x) - f(0)}{x}\right|$ ifadesini $|\cos(1/x)| \le 1$ ile üstten sınırlayın.`,
        answer: String.raw`$f'(0) = 0$`,
        steps: [
          String.raw`$x \neq 0$ için fark bölümünü yazalım: $\frac{f(x) - f(0)}{x - 0} = \frac{g(x)\cos(1/x)}{x}$.`,
          String.raw`Mutlak değer ve $|\cos(1/x)| \le 1$ özelliğini kullanalım: $0 \le \left|\frac{g(x)\cos(1/x)}{x}\right| \le \left|\frac{g(x)}{x}\right| = \left|\frac{g(x) - g(0)}{x - 0}\right|$.`,
          String.raw`$g$ fonksiyonu $0$'da türevli ve $g'(0) = 0$ olduğundan $\lim_{x \to 0} \left|\frac{g(x) - g(0)}{x - 0}\right| = |g'(0)| = 0$'dır.`,
          String.raw`Sıkıştırma Teoremi gereği $\lim_{x \to 0} \frac{f(x) - f(0)}{x - 0} = 0$, yani $f'(0) = 0$ elde edilir.`,
        ],
      },
    ],
  },
  {
    id: 'ch3-t2',
    chapterId: 'ch3',
    number: '3.2',
    title: 'Türev Almada Genel Kurallar ve Zincir Kuralı',
    shortSummary:
      'Kuvvet, toplam, çarpım, bölüm kurallarının ispatları ve bileşke için zincir kuralı.',
    pdfPages: 'Kitap s. 116–122',
    blocks: [
      {
        type: 'heading',
        text: 'Temel Kuralların Tanımdan Türetilmesi',
      },
      {
        type: 'paragraph',
        text: String.raw`Her fonksiyonun türevini sıfırdan limit alarak hesaplamak zahmetlidir. Bunun yerine temel kuralları bir kez limit tanımından türetir, ardından karmaşık ifadeleri bu yapı taşlarıyla hızlıca çözeriz. Aşağıda her bir kuralın arkasındaki cebirsel mekanizmayı görelim.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: String.raw`Sabit, Kuvvet ve Doğrusallık Kuralları (Teorem 3.3–3.6)`,
        body: [
          String.raw`Sabit $c$, pozitif tam sayı $n \in \mathbb{N}$ ve $x$ noktasında türevli $f, g$ fonksiyonları için:`,
        ],
        latex: String.raw`\begin{aligned}
(c)' &= 0 & (x^n)' &= n x^{n-1} \\
[c f(x)]' &= c f'(x) & [f(x) \pm g(x)]' &= f'(x) \pm g'(x)
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`Sabit fonksiyonun türevi $\lim_{h \to 0} \frac{c - c}{h} = \lim_{h \to 0} 0 = 0$'dır. Kuvvet kuralı için $a^n - b^n = (a-b)(a^{n-1} + a^{n-2}b + \cdots + b^{n-1})$ özdeşliğini $a = x+h$ ve $b = x$ ile kullanırız:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(x^n)' &= \lim_{h \to 0} \frac{(x+h)^n - x^n}{h} \\
&= \lim_{h \to 0} \frac{\bigl[(x+h) - x\bigr]\bigl[(x+h)^{n-1} + (x+h)^{n-2}x + \cdots + x^{n-1}\bigr]}{h} \\
&= \lim_{h \to 0} \bigl[(x+h)^{n-1} + (x+h)^{n-2}x + \cdots + x^{n-1}\bigr] \\
&= \underbrace{x^{n-1} + x^{n-1} + \cdots + x^{n-1}}_{n \text{ terim}} = n x^{n-1}
\end{aligned}`,
        caption: String.raw`Bu kuvvet kuralı birazdan bölüm kuralıyla negatif tam sayılara da genişletilecektir.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Sabit çarpan ve toplam kuralları doğrudan limitin doğrusallığından gelir: $\lim_{h \to 0} \frac{cf(x+h)-cf(x)}{h} = c\lim_{h \to 0} \frac{f(x+h)-f(x)}{h} = cf'(x)$ ve $\lim_{h \to 0} \frac{[f(x+h)+g(x+h)]-[f(x)+g(x)]}{h} = f'(x) + g'(x)$. Bu ikisinin birleşimi (Sonuç 3.2) $[af(x) + bg(x)]' = af'(x) + bg'(x)$ doğrusallığını ve dolayısıyla her polinomun terim terim türevlenebilmesini sağlar.`,
      },
      {
        type: 'heading',
        text: 'Çarpım Kuralı ve Ekle-Çıkar Numarası',
      },
      {
        type: 'paragraph',
        text: String.raw`Çarpımın türevi kesinlikle türevlerin çarpımı değildir! $(x \cdot x)' = (x^2)' = 2x$ iken $x' \cdot x' = 1 \cdot 1 = 1$'dir. Nedenini görmek için fark bölümüne bir ara terim ekleyip çıkaralım: $-f(x)g(x+h) + f(x)g(x+h)$. Bu numara, $f$'deki değişimle $g$'deki değişimi birbirinden ayırmamızı sağlar:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(fg)'(x) &= \lim_{h \to 0} \frac{f(x+h)g(x+h) - f(x)g(x)}{h} \\
&= \lim_{h \to 0} \frac{f(x+h)g(x+h) - f(x)g(x+h) + f(x)g(x+h) - f(x)g(x)}{h} \\
&= \lim_{h \to 0} \left[\frac{f(x+h) - f(x)}{h}\,g(x+h) + f(x)\,\frac{g(x+h) - g(x)}{h}\right] \\
&= f'(x)\,\lim_{h \to 0} g(x+h) + f(x)\,g'(x) \\
&= f'(x)g(x) + f(x)g'(x)
\end{aligned}`,
        caption: String.raw`Son adımda $g$'nin $x$'te türevli olduğu için sürekli olması ($\lim_{h \to 0} g(x+h) = g(x)$) kullanıldı.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: String.raw`Teorem 3.7 — Çarpım Kuralı`,
        body: [
          String.raw`$f$ ve $g$, $x$ noktasında türevlenebilir ise $f \cdot g$ çarpımı da $x$ noktasında türevlenebilirdir ve $[f(x)g(x)]' = f'(x)g(x) + f(x)g'(x)$ olur.`,
          String.raw`Üçlü çarpım için kuralı tekrarlayarak $(fgh)' = f'gh + fg'h + fgh'$ elde edilir.`,
        ],
      },
      {
        type: 'heading',
        text: 'Bölüm Kuralı ve Negatif Üslere Genişleme',
      },
      {
        type: 'paragraph',
        text: String.raw`$g(x) \neq 0$ iken $(f/g)$ oranının fark bölümünde payda eşitleyelim. Paydada $g(x)g(x+h)$ oluşur; $g$ sürekli olduğundan $h \to 0$ iken bu çarpım $g^2(x)$ olur ve sıfırdan farklıdır. Payda ise bu kez $-f(x)g(x) + f(x)g(x)$ ekleyip çıkararak türevlere ayırırız:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\left(\frac{f}{g}\right)'(x) &= \lim_{h \to 0} \frac{f(x+h)g(x) - f(x)g(x+h)}{h\,g(x)g(x+h)} \\
&= \lim_{h \to 0} \frac{f(x+h)g(x) - f(x)g(x) + f(x)g(x) - f(x)g(x+h)}{h\,g(x)g(x+h)} \\
&= \lim_{h \to 0} \frac{1}{g(x)g(x+h)} \left[\frac{f(x+h)-f(x)}{h}\,g(x) - f(x)\,\frac{g(x+h)-g(x)}{h}\right] \\
&= \frac{f'(x)g(x) - f(x)g'(x)}{[g(x)]^2}
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: String.raw`Teorem 3.9 — Bölüm Kuralı`,
        body: [
          String.raw`$f$ ve $g$, $x$ noktasında türevlenebilir ve $g(x) \neq 0$ ise $f/g$ bölümü de $x$'te türevlenebilirdir.`,
          String.raw`Hemen bir sonuç olarak $n \in \mathbb{N}$ ve $x \neq 0$ için $(x^{-n})' = (1/x^n)' = \frac{0 \cdot x^n - 1 \cdot n x^{n-1}}{x^{2n}} = -n x^{-n-1}$ bulunur. Böylece kuvvet kuralı $(x^k)' = k x^{k-1}$ tüm tam sayılar $k \in \mathbb{Z}$ için geçerlidir (aslında rasyonel ve reel üsler için de geçerli olduğu ileride logaritmik türevle gösterilecektir).`,
        ],
        latex: String.raw`\left[\frac{f(x)}{g(x)}\right]' = \frac{f'(x)g(x) - f(x)g'(x)}{[g(x)]^2} \qquad (g(x) \neq 0)`,
      },
      {
        type: 'heading',
        text: 'Zincir Kuralı: İç İçe Katmanların Türevi',
      },
      {
        type: 'paragraph',
        text: String.raw`$y = [f(x)]^2$ için çarpım kuralı $2f(x)f'(x)$, $y = [f(x)]^3$ için yine çarpım kuralı $3[f(x)]^2 f'(x)$ verir. Örüntü açıktır: $y = u^n$ ve $u = f(x)$ yazarsak $\frac{dy}{du} = n u^{n-1}$ ve $\frac{du}{dx} = f'(x)$ çarpımı toplam değişim oranını verir. Sezgisel olarak $x$'teki 1 birimlik değişim $u$'yu $du/dx$ kadar, $u$'daki 1 birimlik değişim ise $y$'yi $dy/du$ kadar değiştiriyorsa, bileşke etki bu iki hızın çarpımıdır.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: String.raw`Teorem 3.8 — Zincir Kuralı`,
        body: [
          String.raw`$f$ fonksiyonu $x$ noktasında, $g$ fonksiyonu ise $u = f(x)$ noktasında türevlenebilir ise $g \circ f$ bileşke fonksiyonu $x$ noktasında türevlenebilirdir:`,
          String.raw`Çok katmanlı $y = u(v(w(x)))$ bileşkelerinde dıştan içe doğru türevler çarpılır: $\dfrac{dy}{dx} = \dfrac{dy}{du}\cdot\dfrac{du}{dv}\cdot\dfrac{dv}{dw}\cdot\dfrac{dw}{dx}$.`,
        ],
        latex: String.raw`(g \circ f)'(x) = \bigl[g(f(x))\bigr]' = g'(f(x))\cdot f'(x) \qquad \left(\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx}\right)`,
      },
      {
        type: 'paragraph',
        text: String.raw`Titiz ispatta küçük bir incelik vardır: $k = f(x+h) - f(x)$ dediğimizde doğrudan $\frac{g(u+k)-g(u)}{k}\cdot\frac{k}{h}$ yazmak, $k$'nın $h \to 0$ iken sonsuz kez sıfır olabildiği durumlarda (örneğin sabit fonksiyonlarda) sıfıra bölme hatası üretir. Mustafa Balcı kitabındaki $\lambda(t)$ yardımcı fonksiyonu bu açığı tamamen kapatır:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
u &= f(x), \quad k(h) = f(x+h) - f(x) \\[4pt]
\lambda(t) &= \begin{cases}
\dfrac{g(u+t) - g(u)}{t} - g'(u), & t \neq 0 \\[6pt]
0, & t = 0
\end{cases}
\end{aligned}`,
        caption: String.raw`$g$, $u$ noktasında türevli olduğundan $\lim_{t \to 0} \lambda(t) = 0 = \lambda(0)$, yani $\lambda$ fonksiyonu $t = 0$'da süreklidir.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Her $t$ için (sıfır olduğunda da iki taraf $0$ olduğundan!) $g(u+t) - g(u) = t\bigl[\lambda(t) + g'(u)\bigr]$ özdeşliği geçerlidir. $t = k(h)$ yazıp $h$'ye bölelim. $f$, $x$'te sürekli olduğundan $h \to 0$ iken $k(h) \to 0$, dolayısıyla $\lambda(k(h)) \to \lambda(0) = 0$ olur:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(g \circ f)'(x) &= \lim_{h \to 0} \frac{g(u + k(h)) - g(u)}{h} \\
&= \lim_{h \to 0} \bigl[\lambda(k(h)) + g'(u)\bigr]\,\frac{k(h)}{h} \\
&= \bigl[0 + g'(u)\bigr]\,f'(x) = g'(f(x))\,f'(x)
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Genel Kuvvet Kuralı ve Özet Referans',
        body: [
          String.raw`Zincir kuralını kuvvet kuralıyla birleştirirsek her türevlenebilir $u = u(x)$ ve rasyonel (uygun aralıkta) $r$ için $\bigl[u(x)^r\bigr]' = r\,[u(x)]^{r-1}\cdot u'(x)$ elde ederiz. Özellikle sık çıkan $\sqrt{u}$ ve $1/u$ biçimlerini tanımak hız kazandırır.`,
        ],
        latex: String.raw`\bigl(\sqrt{u}\bigr)' = \frac{u'}{2\sqrt{u}} \quad (u > 0), \qquad \left(\frac{1}{u}\right)' = -\frac{u'}{u^2} \quad (u \neq 0)`,
      },
      {
        type: 'table',
        headers: ['Kural', 'İfade', 'Koşul'],
        rows: [
          ['Sabit', String.raw`$(c)' = 0$`, String.raw`$c \in \mathbb{R}$`],
          ['Kuvvet', String.raw`$(x^n)' = nx^{n-1}$`, String.raw`$n \in \mathbb{Z}$ ($n \le 0$ için $x \neq 0$)`],
          ['Doğrusallık', String.raw`$(af + bg)' = af' + bg'$`, String.raw`$f, g$ türevli`],
          ['Çarpım', String.raw`$(fg)' = f'g + fg'$`, String.raw`$f, g$ türevli`],
          ['Bölüm', String.raw`$(f/g)' = \frac{f'g - fg'}{g^2}$`, String.raw`$g(x) \neq 0$`],
          ['Zincir', String.raw`$(g \circ f)'(x) = g'(f(x))\,f'(x)$`, String.raw`$f$, $x$'te; $g$, $f(x)$'te türevli`],
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t2-we1',
        title: String.raw`Çarpım ve Bölüm Kuralları Uygulaması`,
        problem: String.raw`$f(x) = (x^2 + 1)(x^5 + 4x^2 + 2x + 1)$ fonksiyonunun türevini ve $g(x) = \dfrac{x^2 + 1}{x + 2}$ için $g'(0)$ değerini bulunuz.`,
        steps: [
          String.raw`$f$ için çarpım kuralını uygulayalım: $f'(x) = (x^2+1)'(x^5+4x^2+2x+1) + (x^2+1)(x^5+4x^2+2x+1)'$.`,
          String.raw`Temel kuvvet ve toplam kurallarından: $f'(x) = 2x(x^5+4x^2+2x+1) + (x^2+1)(5x^4+8x+2)$.`,
          String.raw`Parantezleri açıp benzer terimleri toplayalım: $(2x^6 + 8x^3 + 4x^2 + 2x) + (5x^6 + 5x^4 + 8x^3 + 2x^2 + 8x + 2) = 7x^6 + 5x^4 + 16x^3 + 6x^2 + 10x + 2$.`,
          String.raw`$g$ için bölüm kuralını uygulayalım ($x \neq -2$): $g'(x) = \frac{2x(x+2) - (x^2+1)(1)}{(x+2)^2} = \frac{2x^2 + 4x - x^2 - 1}{(x+2)^2} = \frac{x^2 + 4x - 1}{(x+2)^2}$.`,
          String.raw`$x = 0$ yazarak $g'(0) = \frac{0 + 0 - 1}{(0 + 2)^2} = -\frac{1}{4}$ elde edilir.`,
        ],
        finalAnswer: String.raw`$f'(x) = 7x^6 + 5x^4 + 16x^3 + 6x^2 + 10x + 2$, $g'(0) = -\frac{1}{4}$`,
      },
      {
        id: 'ch3-t2-we2',
        title: String.raw`İç İçe Katmanlar: Zincir Kuralı`,
        problem: String.raw`(a) $f(x) = (2x + 3)^{100}$ için $f'(0)$ değerini, (b) $y = u^3 - 5u^2 + 4u + 8$ ve $u = \sqrt{4x + 5}$ iken $x = 1$'deki $\dfrac{dy}{dx}$ değerini hesaplayınız.`,
        steps: [
          String.raw`(a) Dış katman $u^{100}$, iç katman $u = 2x + 3$. Zincir ve genel kuvvet kuralıyla $f'(x) = 100(2x+3)^{99}\cdot (2x+3)' = 200(2x+3)^{99}$.`,
          String.raw`$x = 0$ yerine koyarsak $f'(0) = 200 \cdot 3^{99}$ bulunur.`,
          String.raw`(b) $x = 1$ iken ara değişken $u = \sqrt{4(1)+5} = \sqrt{9} = 3$ değerini alır.`,
          String.raw`Ayrı ayrı türevleri hesaplayalım: $\frac{dy}{du} = 3u^2 - 10u + 4$, $u = 3$'te $27 - 30 + 4 = 1$; $\frac{du}{dx} = \frac{4}{2\sqrt{4x+5}} = \frac{2}{\sqrt{4x+5}}$, $x = 1$'de $\frac{2}{3}$.`,
          String.raw`Zincir kuralıyla $\left.\frac{dy}{dx}\right|_{x=1} = \left.\frac{dy}{du}\right|_{u=3}\cdot\left.\frac{du}{dx}\right|_{x=1} = 1 \cdot \frac{2}{3} = \frac{2}{3}$.`,
        ],
        finalAnswer: String.raw`(a) $200 \cdot 3^{99}$  (b) $\frac{2}{3}$`,
      },
      {
        id: 'ch3-t2-we3',
        title: String.raw`Tablodan Zincir Kuralı Okuma (Mustafa Balcı, Prob. 8)`,
        problem: String.raw`Aşağıdaki tabloya göre $(f \circ g)'(-1)$, $(f \circ g)'(0)$, $(f \circ g)'(2)$ ve $(g \circ f)'(1)$ değerlerini bulunuz:
$x=-1$: $f=1,\ g=2,\ f'=0,\ g'=-1$;
$x=0$: $f=2,\ g=-1,\ f'=2,\ g'=0$;
$x=1$: $f=1,\ g=2,\ f'=-1,\ g'=-1$;
$x=2$: $f=0,\ g=1,\ f'=1,\ g'=2$.`,
        steps: [
          String.raw`$(f \circ g)'(x) = f'(g(x))\cdot g'(x)$ formülünde önce iç fonksiyonun çıktısını $g(x)$ satırından okuyup, sonra $f'$ sütununa o yeni $x$ değerinde bakmalıyız.`,
          String.raw`$(f \circ g)'(-1) = f'(g(-1))\cdot g'(-1) = f'(2)\cdot (-1) = 1\cdot (-1) = -1$.`,
          String.raw`$(f \circ g)'(0) = f'(g(0))\cdot g'(0) = f'(-1)\cdot 0 = 0\cdot 0 = 0$.`,
          String.raw`$(f \circ g)'(2) = f'(g(2))\cdot g'(2) = f'(1)\cdot 2 = (-1)\cdot 2 = -2$.`,
          String.raw`$(g \circ f)'(1) = g'(f(1))\cdot f'(1) = g'(1)\cdot (-1) = (-1)\cdot (-1) = 1$.`,
        ],
        finalAnswer: String.raw`$-1,\ 0,\ -2,\ 1$`,
      },
      {
        id: 'ch3-t2-we4',
        title: String.raw`İlişkili Hızlar: Şişirilen Balon`,
        problem: String.raw`Hava ile şişirilen küre şeklindeki bir balonun yarıçapı $r = 4$ cm iken artma hızı $0{,}3\text{ cm/s}$'dir. Bu anda balonun hacminin değişim hızını bulunuz.`,
        steps: [
          String.raw`Kürenin hacmi yarıçapa bağlıdır: $V(r) = \frac{4}{3}\pi r^3$, yarıçap da zamana bağlıdır: $r = r(t)$.`,
          String.raw`Zincir kuralıyla hacmin zamana göre değişim hızı $\frac{dV}{dt} = \frac{dV}{dr}\cdot\frac{dr}{dt} = 4\pi r^2 \cdot \frac{dr}{dt}$ olur.`,
          String.raw`$r = 4$ ve $\frac{dr}{dt} = 0{,}3 = \frac{3}{10}$ değerlerini yerine yazalım: $\frac{dV}{dt} = 4\pi (16)\cdot \frac{3}{10} = 64\pi \cdot \frac{3}{10} = \frac{96\pi}{5} = 19{,}2\pi \approx 60{,}32\text{ cm}^3/\text{s}$.`,
        ],
        finalAnswer: String.raw`$19{,}2\pi \approx 60{,}32\text{ cm}^3/\text{s}$`,
      },
      {
        id: 'ch3-t2-we5',
        title: String.raw`Tek ve Çift Fonksiyonların Türev Paritesi`,
        problem: String.raw`Türevlenebilir tek bir fonksiyonun türevinin çift, çift bir fonksiyonun türevinin tek olduğunu kanıtlayınız. Tersi doğru mudur?`,
        steps: [
          String.raw`$f$ tek fonksiyon ise her $x$ için $f(-x) = -f(x)$ özdeşliği sağlanır. Eşitliğin iki yanının $x$'e göre türevini zincir kuralıyla alalım: $f'(-x)\cdot (-1) = -f'(x) \implies f'(-x) = f'(x)$. Dolayısıyla $f'$ çift fonksiyondur.`,
          String.raw`$g$ çift fonksiyon ise her $x$ için $g(-x) = g(x)$ sağlanır. İki yanın türevini alalım: $g'(-x)\cdot (-1) = g'(x) \implies g'(-x) = -g'(x)$. Dolayısıyla $g'$ tek fonksiyondur.`,
          String.raw`Tersi için inceleme: $h(x) = x^3 + 1$ alırsak $h'(x) = 3x^2$ çift fonksiyondur. Ancak $h(-1) = 0$ ve $h(1) = 2$ olduğundan $h$ tek değildir (ne tek ne de çifttir). Öte yandan türevi tek olan her fonksiyonun integrali sabit farkıyla çift olacağından ($f(x) = \text{çift} + C$), türevi tek olan türevlenebilir fonksiyon daima çifttir.`,
        ],
        finalAnswer: String.raw`Tek $\implies$ çift türev; çift $\implies$ tek türev. Türevi çift olan fonksiyonun tek olması gerekmez (örnek: $x^3 + 1$).`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t2-q1',
        difficulty: 'Temel',
        prompt: String.raw`$g(x) = \dfrac{1}{x+1} - \dfrac{1}{x-1}$ fonksiyonunun türevini bulunuz.`,
        hint: String.raw`Her terimi $(u)^{-1}$ olarak yazıp $(1/u)' = -u'/u^2$ kuralını uygulayın.`,
        answer: String.raw`$g'(x) = \frac{1}{(x-1)^2} - \frac{1}{(x+1)^2} = \frac{4x}{(x^2-1)^2}$`,
        steps: [
          String.raw`$\left(\frac{1}{x+1}\right)' = -\frac{1}{(x+1)^2}$ ve $\left(\frac{1}{x-1}\right)' = -\frac{1}{(x-1)^2}$.`,
          String.raw`Fark alınca $g'(x) = -\frac{1}{(x+1)^2} + \frac{1}{(x-1)^2}$.`,
          String.raw`Payda eşitlersek: $\frac{(x+1)^2 - (x-1)^2}{(x^2-1)^2} = \frac{4x}{(x^2-1)^2}$ ($x \neq \pm 1$).`,
        ],
      },
      {
        id: 'ch3-t2-q2',
        difficulty: 'Temel',
        prompt: String.raw`$a, b, c, d$ sabitleri için $s(x) = \dfrac{ax + b}{cx + d}$ homografik fonksiyonunun türevini hesaplayınız.`,
        hint: String.raw`Bölüm kuralını uygulayıp paydaki $acx$ terimlerini sadeleştirin.`,
        answer: String.raw`$s'(x) = \frac{ad - bc}{(cx+d)^2}$`,
        steps: [
          String.raw`Bölüm kuralı ($cx + d \neq 0$): $s'(x) = \frac{a(cx+d) - c(ax+b)}{(cx+d)^2}$.`,
          String.raw`Payı açalım: $acx + ad - acx - bc = ad - bc$.`,
          String.raw`Sonuç: $s'(x) = \frac{ad - bc}{(cx+d)^2}$. Payın bir $2\times 2$ determinant olduğuna dikkat ediniz.`,
        ],
      },
      {
        id: 'ch3-t2-q3',
        difficulty: 'Orta',
        prompt: String.raw`$k(x) = \dfrac{(1-x)^2}{(1+x)^3}$ fonksiyonunun $x = 0$ noktasındaki türevini bulunuz.`,
        hint: String.raw`Bölüm kuralı ile zincir kuralını birlikte uygulayıp $x = 0$ değerini sadeleştirme yapmadan doğrudan yerine koyabilirsiniz.`,
        answer: String.raw`$k'(0) = -5$`,
        steps: [
          String.raw`Payın türevi $2(1-x)(-1) = -2(1-x)$, paydanın türevi $3(1+x)^2(1) = 3(1+x)^2$.`,
          String.raw`Bölüm kuralı: $k'(x) = \frac{-2(1-x)(1+x)^3 - 3(1+x)^2(1-x)^2}{(1+x)^6}$.`,
          String.raw`$x = 0$ koyarsak: $k'(0) = \frac{-2(1)(1) - 3(1)(1)}{1^6} = -5$.`,
        ],
      },
      {
        id: 'ch3-t2-q4',
        difficulty: 'Orta',
        prompt: String.raw`Tabloda $x=1$ için $(f, g, f', g') = (1, 3, -1, 0)$ ve $x=3$ için $(f, g, f', g') = (4, 1, 3, 2)$ verilmiştir. $(f/g)'(3)$ ve $\bigl(\sqrt{f^2 + g^2}\bigr)'(3)$ değerlerini bulunuz.`,
        hint: String.raw`İkinci ifadede $(\sqrt{u})' = \frac{u'}{2\sqrt{u}}$ ve $u = f^2 + g^2 \implies u' = 2ff' + 2gg'$ kullanın.`,
        answer: String.raw`$-5$ ve $\frac{14}{\sqrt{17}}$`,
        steps: [
          String.raw`Bölüm kuralıyla $(f/g)'(3) = \frac{f'(3)g(3) - f(3)g'(3)}{[g(3)]^2} = \frac{3(1) - 4(2)}{1^2} = -5$.`,
          String.raw`Zincir kuralıyla $\bigl(\sqrt{f^2+g^2}\bigr)'(x) = \frac{2f(x)f'(x) + 2g(x)g'(x)}{2\sqrt{f^2(x)+g^2(x)}} = \frac{f(x)f'(x) + g(x)g'(x)}{\sqrt{f^2(x)+g^2(x)}}$.`,
          String.raw`$x = 3$ değerlerini yazalım: $\frac{4(3) + 1(2)}{\sqrt{4^2 + 1^2}} = \frac{12 + 2}{\sqrt{17}} = \frac{14}{\sqrt{17}}$.`,
        ],
      },
      {
        id: 'ch3-t2-q5',
        difficulty: 'İleri',
        prompt: String.raw`$f(0) = 1$, $\lim_{x \to 0} \dfrac{f(x) - 1}{x} = 2$ ve $g(x) = (x^2 + 3)^4 f(x)$ olduğuna göre $g'(0)$ değerini hesaplayınız.`,
        hint: String.raw`Verilen limitin doğrudan $f'(0)$ tanımı olduğunu fark edin.`,
        answer: String.raw`$g'(0) = 162$`,
        steps: [
          String.raw`$f(0) = 1$ olduğundan $\lim_{x \to 0} \frac{f(x)-1}{x} = \lim_{x \to 0} \frac{f(x)-f(0)}{x-0} = f'(0) = 2$ bulunur.`,
          String.raw`Çarpım ve zincir kuralıyla $g'(x) = 4(x^2+3)^3(2x)f(x) + (x^2+3)^4 f'(x)$.`,
          String.raw`$x = 0$ yazarsak ilk terim $0$ olur: $g'(0) = 0 + 3^4 \cdot 2 = 81 \cdot 2 = 162$.`,
        ],
      },
    ],
  },
  {
    id: 'ch3-t3',
    chapterId: 'ch3',
    number: '3.3',
    title: 'Ters Fonksiyonun Türevi',
    shortSummary:
      "(f^-1)’(y) = 1 / f’(x) kuralının türetilmesi ve uygulamaları.",
    pdfPages: 'Kitap s. 123',
    blocks: [
      {
        type: 'heading',
        text: 'Geometrik Sezgi: Çarpmaya Göre Ters Eğimler',
      },
      {
        type: 'paragraph',
        text: String.raw`Birebir ve örten bir $f$ fonksiyonunun tersi $f^{-1}$, grafiğin $y = x$ doğrusuna göre yansımasıdır. Bu yansıma her $(x_0, y_0)$ noktasını $(y_0, x_0)$ noktasına taşırken yatay değişim ($\Delta x$) ile dikey değişimin ($\Delta y$) rollerini değiştirir. Dolayısıyla eğrinin $(x_0, y_0)$ noktasındaki teğet eğimi $m = \Delta y / \Delta x$ ise, ters eğrinin $(y_0, x_0)$ noktasındaki teğet eğimi $1/m = \Delta x / \Delta y$ olmalıdır.`,
      },
      {
        type: 'heading',
        text: 'Kuralın Zincir Kuralı ve Limit Tanımıyla Türetilmesi',
      },
      {
        type: 'paragraph',
        text: String.raw`Ters fonksiyonun temel özdeşliği $f(f^{-1}(y)) = y$'dir. Ters fonksiyonun türevlenebilir olduğunu bildiğimizde her iki yanın $y$'ye göre türevini zincir kuralıyla almak formülü iki satırda verir:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\frac{d}{dy}\bigl[f(f^{-1}(y))\bigr] &= \frac{d}{dy}(y) \\
f'(f^{-1}(y)) \cdot (f^{-1})'(y) &= 1 \\
(f^{-1})'(y_0) &= \frac{1}{f'(f^{-1}(y_0))} = \frac{1}{f'(x_0)} \qquad \bigl(y_0 = f(x_0),\ f'(x_0) \neq 0\bigr)
\end{aligned}`,
        caption: String.raw`Leibniz gösteriminde bu ilişki $\dfrac{dx}{dy} = \dfrac{1}{dy/dx}$ biçiminde son derece akılda kalıcıdır.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: String.raw`Teorem 3.10 — Ters Fonksiyonun Türevi`,
        body: [
          String.raw`$f : [a, b] \to [c, d]$ fonksiyonu birebir örten olsun. $f$, $x_0 \in (a, b)$ noktasında türevlenebilir ve $f'(x_0) \neq 0$ ise $f^{-1} : [c, d] \to [a, b]$ fonksiyonu da $y_0 = f(x_0)$ noktasında türevlenebilirdir ve:`,
        ],
        latex: String.raw`(f^{-1})'(y_0) = \frac{1}{f'(x_0)}`,
      },
      {
        type: 'paragraph',
        text: String.raw`Mustafa Balcı'nın verdiği limit tanımı ispatı, ters fonksiyonun türevlenebilirliğini önceden varsaymaya bile gerek bırakmaz. $y = f(x)$ ve $y_0 = f(x_0)$ yazalım. $f$, $x_0$'da türevli olduğundan süreklidir; sürekli birebir fonksiyonun tersi de sürekli olduğundan $y \to y_0$ iken $x \to x_0$ olur:`,
      },
      {
        type: 'formula',
        latex: String.raw`(f^{-1})'(y_0) = \lim_{y \to y_0} \frac{f^{-1}(y) - f^{-1}(y_0)}{y - y_0} = \lim_{x \to x_0} \frac{x - x_0}{f(x) - f(x_0)} = \lim_{x \to x_0} \frac{1}{\dfrac{f(x) - f(x_0)}{x - x_0}} = \frac{1}{f'(x_0)}`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'İki Kritik Dikkat Noktası',
        body: [
          String.raw`1) Girdiyi karıştırmayın: $(f^{-1})'(y_0)$ istendiğinde paydaya $f'(y_0)$ değil, $f(x_0) = y_0$ denklemini sağlayan $x_0$ için $f'(x_0)$ yazılır.`,
          String.raw`2) Yatay teğet engeli: Eğer $f'(x_0) = 0$ ise $y = x$ yansıması bu yatay teğeti düşey teğete dönüştürür; bu nedenle $f^{-1}$ fonksiyonu $y_0 = f(x_0)$ noktasında türevlenebilir değildir (örneğin $f(x) = x^3$ için $f'(0) = 0$ olup $f^{-1}(y) = \sqrt[3]{y}$, $y = 0$'da düşey teğete sahiptir).`,
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`Bu teoremin en büyük gücü, $f^{-1}(y)$ için açık bir cebirsel formül bulamadığımız durumlarda ortaya çıkar. Beşinci derece $f(x) = x^5 + x$ ya da üçüncü derece $f(x) = x^3 + 4x$ gibi fonksiyonların tersini kapalı formda yazmak çok zor veya imkânsızdır; ancak türevini tek bir kök gözlemiyle saniyeler içinde bulabiliriz.`,
      },
      {
        type: 'heading',
        text: 'Üç Adımlı Uygulama Planı',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`$f$'nin birebirliğini (genellikle $f'(x) > 0$ veya $f'(x) < 0$ göstererek) doğrulayın.`,
          String.raw`$f(x_0) = y_0$ denklemini sağlayan tek $x_0$ değerini bulun.`,
          String.raw`$f'(x_0) \neq 0$ olduğunu kontrol edip $(f^{-1})'(y_0) = \dfrac{1}{f'(x_0)}$ hesaplayın.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t3-we1',
        title: String.raw`Tersi Kapalı Formda Yazılamayan Fonksiyon: $x^5 + x$`,
        problem: String.raw`$f(x) = x^5 + x$ fonksiyonu için $(f^{-1})'(2)$ türevini hesaplayınız.`,
        steps: [
          String.raw`Birebirlik kontrolü: $f'(x) = 5x^4 + 1$. Her $x \in \mathbb{R}$ için $5x^4 \ge 0$ olduğundan $f'(x) \ge 1 > 0$'dır. Dolayısıyla $f$ kesin artan, birebir ve tüm $\mathbb{R}$ üzerinde örtendir.`,
          String.raw`$y_0 = 2$ olduğundan $f(x_0) = 2 \implies x_0^5 + x_0 = 2$ denklemini çözelim. Gözlemle $x_0 = 1$ ($1^5 + 1 = 2$) bu denklemi sağlar; $f$ kesin artan olduğundan tek çözümdür.`,
          String.raw`$f'(1) = 5(1)^4 + 1 = 6 \neq 0$ bulunur.`,
          String.raw`Teorem 3.10 gereği $(f^{-1})'(2) = \frac{1}{f'(1)} = \frac{1}{6}$.`,
        ],
        finalAnswer: String.raw`$(f^{-1})'(2) = \frac{1}{6}$`,
      },
      {
        id: 'ch3-t3-we2',
        title: String.raw`Kübik Örnek: $f(x) = x^3 + 4x$ (Mustafa Balcı, Prob. 7)`,
        problem: String.raw`$f(x) = x^3 + 4x$ fonksiyonu için $(f^{-1})'(5)$ değerini bulunuz.`,
        steps: [
          String.raw`$f'(x) = 3x^2 + 4 \ge 4 > 0$ olduğu için $f$ kesin artandır ve tersi $\mathbb{R}$'nin tamamında tanımlıdır.`,
          String.raw`$f(x_0) = 5 \implies x_0^3 + 4x_0 = 5$. $x_0 = 1$ denendiğinde $1 + 4 = 5$ sağlanır; teklikten ötürü $x_0 = 1$'dir.`,
          String.raw`$f'(1) = 3(1)^2 + 4 = 7$ hesaplanır.`,
          String.raw`Sonuç: $(f^{-1})'(5) = \frac{1}{f'(1)} = \frac{1}{7}$.`,
        ],
        finalAnswer: String.raw`$(f^{-1})'(5) = \frac{1}{7}$`,
      },
      {
        id: 'ch3-t3-we3',
        title: String.raw`Açık Tersle Çapraz Doğrulama`,
        problem: String.raw`$f : [0, \infty) \to [-1, \infty)$, $f(x) = x^2 - 1$ fonksiyonu için $(f^{-1})'(3)$ türevini hem teoremle hem de $f^{-1}(y)$'yi açıkça bularak hesaplayınız.`,
        steps: [
          String.raw`Teoremle: $x^2 - 1 = 3 \implies x^2 = 4$. Tanım kümesi $[0, \infty)$ olduğundan $x_0 = 2$ seçilir.`,
          String.raw`$f'(x) = 2x \implies f'(2) = 4$, böylece $(f^{-1})'(3) = \frac{1}{4}$.`,
          String.raw`Açık tersle: $y = x^2 - 1$ ve $x \ge 0$ için $x = \sqrt{y + 1}$, yani $f^{-1}(y) = \sqrt{y + 1}$. Türevi $(f^{-1})'(y) = \frac{1}{2\sqrt{y+1}}$ olur. $y = 3$ yazarsak $\frac{1}{2\sqrt{4}} = \frac{1}{4}$ aynı sonucu verir.`,
          String.raw`Ek gözlem: $y_0 = -1$ ($x_0 = 0$) noktasında $f'(0) = 0$ olduğu için açık formülün paydası sıfır olur ve ters fonksiyon orada türevlenemez.`,
        ],
        finalAnswer: String.raw`$(f^{-1})'(3) = \frac{1}{4}$`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t3-q1',
        difficulty: 'Temel',
        prompt: String.raw`$f(x) = 2x + 3$ fonksiyonu için $(f^{-1})'(7)$ değerini teorem yardımıyla bulunuz.`,
        hint: String.raw`Önce $2x_0 + 3 = 7$ denklemini çözüp $x_0$'ı bulun.`,
        answer: String.raw`$(f^{-1})'(7) = \frac{1}{2}$`,
        steps: [
          String.raw`$2x_0 + 3 = 7 \implies x_0 = 2$.`,
          String.raw`$f'(x) = 2 \implies f'(2) = 2$.`,
          String.raw`$(f^{-1})'(7) = \frac{1}{f'(2)} = \frac{1}{2}$.`,
        ],
      },
      {
        id: 'ch3-t3-q2',
        difficulty: 'Orta',
        prompt: String.raw`$f(x) = x^3 + 2x - 1$ fonksiyonu için $(f^{-1})'(11)$ türevini hesaplayınız.`,
        hint: String.raw`$x_0^3 + 2x_0 = 12$ denkleminin küçük tam sayı kökünü deneyin.`,
        answer: String.raw`$(f^{-1})'(11) = \frac{1}{14}$`,
        steps: [
          String.raw`$f'(x) = 3x^2 + 2 > 0$ olduğundan $f$ birebir ve örtendir.`,
          String.raw`$x_0^3 + 2x_0 - 1 = 11 \implies x_0^3 + 2x_0 = 12$. $x_0 = 2$ ($8 + 4 = 12$) tek çözümdür.`,
          String.raw`$f'(2) = 3(4) + 2 = 14 \implies (f^{-1})'(11) = \frac{1}{14}$.`,
        ],
      },
      {
        id: 'ch3-t3-q3',
        difficulty: 'Orta',
        prompt: String.raw`$f(x) = x + \sin x$ fonksiyonu için $(f^{-1})'\!\left(\frac{\pi}{2} + 1\right)$ değerini bulunuz.`,
        hint: String.raw`$x_0 = \frac{\pi}{2}$ değerinin $f(x_0) = \frac{\pi}{2} + 1$ verdiğini doğrulayın.`,
        answer: String.raw`$(f^{-1})'\!\left(\frac{\pi}{2} + 1\right) = 1$`,
        steps: [
          String.raw`$f'(x) = 1 + \cos x \ge 0$ olup yalnızca tekil $(2k+1)\pi$ noktalarında sıfırdır; bu nedenle $f$ kesin artan ve birebirdir.`,
          String.raw`$f(\pi/2) = \frac{\pi}{2} + \sin(\pi/2) = \frac{\pi}{2} + 1$ olduğundan $x_0 = \frac{\pi}{2}$.`,
          String.raw`$f'(\pi/2) = 1 + \cos(\pi/2) = 1 + 0 = 1 \neq 0$, dolayısıyla $(f^{-1})'(\pi/2 + 1) = \frac{1}{1} = 1$.`,
        ],
      },
      {
        id: 'ch3-t3-q4',
        difficulty: 'İleri',
        prompt: String.raw`$f(x) = x^5 + 2x^3 + x$ ve $g(x) = f^{-1}(x^2 + 3)$ olarak tanımlanıyor. $g'(1)$ değerini bulunuz.`,
        hint: String.raw`$g$ için önce zincir kuralını yazın: $g'(x) = (f^{-1})'(x^2+3)\cdot 2x$.`,
        answer: String.raw`$g'(1) = \frac{1}{6}$`,
        steps: [
          String.raw`Zincir kuralıyla $g'(1) = (f^{-1})'(1^2 + 3)\cdot 2(1) = 2\,(f^{-1})'(4)$.`,
          String.raw`$f'(x) = 5x^4 + 6x^2 + 1 \ge 1 > 0$ olduğundan $f$ birebirdir. $x_0^5 + 2x_0^3 + x_0 = 4$ denklemini $x_0 = 1$ sağlar ($1 + 2 + 1 = 4$).`,
          String.raw`$f'(1) = 5 + 6 + 1 = 12 \implies (f^{-1})'(4) = \frac{1}{12}$.`,
          String.raw`Sonuç: $g'(1) = 2 \cdot \frac{1}{12} = \frac{1}{6}$.`,
        ],
      },
    ],
  },
  {
    id: 'ch3-t4',
    chapterId: 'ch3',
    number: '3.4',
    title: 'Trigonometrik Fonksiyonların Türevi',
    shortSummary:
      'sin, cos, tan, cot, sec ve csc türevlerinin tanımdan ve kurallarla elde edilmesi.',
    pdfPages: 'Kitap s. 126–128',
    blocks: [
      {
        type: 'heading',
        text: String.raw`Temel İspatlar: $(\sin x)'$ ve $(\cos x)'$`,
      },
      {
        type: 'paragraph',
        text: String.raw`Tüm trigonometrik türevler $\sin x$ ve $\cos x$ fonksiyonlarının türevlerine dayanır. Bu ikisini limit tanımından türetirken Bölüm 2.3'te kanıtladığımız iki temel limite başvururuz: $\lim_{h \to 0} \dfrac{\sin h}{h} = 1$ ve $\lim_{h \to 0} \dfrac{\cos h - 1}{h} = 0$. İkinci limitin kısa hatırlatmasını da ispat içinde gösterelim.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\lim_{h \to 0} \frac{\cos h - 1}{h} &= \lim_{h \to 0} \frac{(1 - 2\sin^2(h/2)) - 1}{h} \\
&= \lim_{h \to 0} \left[-\frac{\sin(h/2)}{h/2} \cdot \sin\frac{h}{2}\right] = (-1) \cdot 0 = 0
\end{aligned}`,
        caption: String.raw`Bu limitin $0$ ve $\sin h / h$ limitinin $1$ olması radyan ölçüsü kullanılmasına bağlıdır.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Şimdi $\sin(x+h) = \sin x \cos h + \cos x \sin h$ toplam özdeşliğini fark bölümüne yerleştirelim:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(\sin x)' &= \lim_{h \to 0} \frac{\sin(x+h) - \sin x}{h} \\
&= \lim_{h \to 0} \frac{\sin x \cos h + \cos x \sin h - \sin x}{h} \\
&= \sin x \cdot \lim_{h \to 0} \frac{\cos h - 1}{h} + \cos x \cdot \lim_{h \to 0} \frac{\sin h}{h} \\
&= \sin x \cdot 0 + \cos x \cdot 1 = \cos x
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`Aynı yöntemi $\cos(x+h) = \cos x \cos h - \sin x \sin h$ özdeşliğiyle $\cos x$ için doğrudan uygulayalım:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(\cos x)' &= \lim_{h \to 0} \frac{\cos(x+h) - \cos x}{h} \\
&= \lim_{h \to 0} \frac{\cos x \cos h - \sin x \sin h - \cos x}{h} \\
&= \cos x \cdot \lim_{h \to 0} \frac{\cos h - 1}{h} - \sin x \cdot \lim_{h \to 0} \frac{\sin h}{h} \\
&= \cos x \cdot 0 - \sin x \cdot 1 = -\sin x
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Neden Daima Radyan?',
        body: [
          String.raw`Eğer açı $x$ derece cinsinden ölçülürse $\sin x^\circ = \sin\!\left(\frac{\pi}{180} x\right)$ olur ve zincir kuralından $\frac{\pi}{180}\cos x^\circ$ ek çarpanı gelir. Kalkülüste $(\sin x)' = \cos x$ temiz formülünün geçerli olması için aksi belirtilmedikçe tüm açılar radyandır.`,
        ],
      },
      {
        type: 'heading',
        text: 'Diğer Dört Fonksiyonun Bölüm Kuralıyla Türetilmesi',
      },
      {
        type: 'paragraph',
        text: String.raw`$\tan x$, $\cot x$, $\sec x$ ve $\csc x$ fonksiyonlarını $\sin x$ ve $\cos x$ cinsinden yazıp bölüm kuralını uygulayarak tamamını tek seferde elde edebiliriz:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(\tan x)' &= \left(\frac{\sin x}{\cos x}\right)' = \frac{\cos x \cdot \cos x - \sin x \cdot (-\sin x)}{\cos^2 x} = \frac{\cos^2 x + \sin^2 x}{\cos^2 x} = \sec^2 x = 1 + \tan^2 x \\[8pt]
(\cot x)' &= \left(\frac{\cos x}{\sin x}\right)' = \frac{(-\sin x)\sin x - \cos x \cdot \cos x}{\sin^2 x} = \frac{-(\sin^2 x + \cos^2 x)}{\sin^2 x} = -\csc^2 x = -(1 + \cot^2 x) \\[8pt]
(\sec x)' &= \left(\frac{1}{\cos x}\right)' = \frac{0 - (-\sin x)}{\cos^2 x} = \frac{1}{\cos x}\cdot\frac{\sin x}{\cos x} = \sec x \tan x \\[8pt]
(\csc x)' &= \left(\frac{1}{\sin x}\right)' = \frac{0 - \cos x}{\sin^2 x} = -\frac{1}{\sin x}\cdot\frac{\cos x}{\sin x} = -\csc x \cot x
\end{aligned}`,
        caption: String.raw`Türevler yalnızca paydanın sıfır olmadığı noktalarda tanımlıdır: $\tan, \sec$ için $x \neq (2k+1)\frac{\pi}{2}$; $\cot, \csc$ için $x \neq k\pi$ ($k \in \mathbb{Z}$).`,
      },
      {
        type: 'heading',
        text: 'Zincir Kuralıyla Birleşik Tablo',
      },
      {
        type: 'paragraph',
        text: String.raw`Pratikte karşılaştığımız fonksiyonların neredeyse tamamı $\sin(3x)$ veya $\tan^3(x^2)$ gibi bileşke biçimindedir. Türevlenebilir herhangi bir $u = u(x)$ fonksiyonu için tablo aşağıdadır. Dikkat ederseniz "co-" ile başlayan üç fonksiyonun ($\cos, \cot, \csc$) tamamının türevi eksi işaretlidir.`,
      },
      {
        type: 'table',
        headers: ['Fonksiyon', 'Türevi ($u = u(x)$)', 'Geçerlilik koşulu'],
        rows: [
          [String.raw`$\sin u$`, String.raw`$(\cos u)\,u'$`, String.raw`$u$ türevli`],
          [String.raw`$\cos u$`, String.raw`$-(\sin u)\,u'$`, String.raw`$u$ türevli`],
          [String.raw`$\tan u$`, String.raw`$\sec^2 u \cdot u' = (1 + \tan^2 u)\,u'$`, String.raw`$u \neq (2k+1)\frac{\pi}{2}$`],
          [String.raw`$\cot u$`, String.raw`$-\csc^2 u \cdot u' = -(1 + \cot^2 u)\,u'$`, String.raw`$u \neq k\pi$`],
          [String.raw`$\sec u$`, String.raw`$\sec u \tan u \cdot u'$`, String.raw`$u \neq (2k+1)\frac{\pi}{2}$`],
          [String.raw`$\csc u$`, String.raw`$-\csc u \cot u \cdot u'$`, String.raw`$u \neq k\pi$`],
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: String.raw`Yazım Farkı: $\sin^n(x)$ ile $\sin(x^n)$`,
        body: [
          String.raw`$\sin^3 x$ ifadesi $(\sin x)^3$ anlamına gelir; dış katman küptür: $3\sin^2 x \cos x$. Buna karşılık $\sin(x^3)$ ifadesinde dış katman sinüstür: $3x^2\cos(x^3)$. Ayrıca Mustafa Balcı kitabının 126. sayfasında $\tan x$ satırının sonunda basım hatası olarak $-\frac{1}{\sin^2 x}$ yazılmıştır; doğru eşitlik $(\tan x)' = \frac{1}{\cos^2 x} = \sec^2 x = 1 + \tan^2 x$ biçimindedir.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t4-we1',
        title: String.raw`Zincir Kuralıyla İç İçe Trigonometrik İfadeler`,
        problem: String.raw`(a) $y = \sin 3x + \cos(x^2 + 1)$ ve (b) $y = (\tan\sqrt{x})^5$ fonksiyonlarının türevlerini bulunuz.`,
        steps: [
          String.raw`(a) İlk terimde dış $\sin$, iç $3x$; ikinci terimde dış $\cos$, iç $x^2 + 1$. Zincir kuralıyla: $y' = \cos(3x)\cdot (3x)' - \sin(x^2+1)\cdot (x^2+1)' = 3\cos 3x - 2x\sin(x^2+1)$.`,
          String.raw`(b) Üç katman var: $(\cdot)^5$, ardından $\tan(\cdot)$, en içte $\sqrt{x}$. Dıştan içe doğru türev alıp çarpalım ($x > 0$, $\sqrt{x} \neq (2k+1)\frac{\pi}{2}$):`,
          String.raw`$y' = 5(\tan\sqrt{x})^4 \cdot \sec^2(\sqrt{x}) \cdot \frac{1}{2\sqrt{x}} = \frac{5\tan^4(\sqrt{x})\sec^2(\sqrt{x})}{2\sqrt{x}}$.`,
        ],
        finalAnswer: String.raw`(a) $3\cos 3x - 2x\sin(x^2+1)$  (b) $\frac{5\tan^4\sqrt{x}\,\sec^2\sqrt{x}}{2\sqrt{x}}$`,
      },
      {
        id: 'ch3-t4-we2',
        title: String.raw`Türev Sonucunu Özdeşlikle Sadeleştirme: $\sin^4 x + \cos^4 x$`,
        problem: String.raw`$y = \sin^4 x + \cos^4 x$ fonksiyonunun türevini en sade biçimiyle bulunuz.`,
        steps: [
          String.raw`Zincir ve genel kuvvet kuralıyla: $y' = 4\sin^3 x \cos x + 4\cos^3 x (-\sin x) = 4\sin x \cos x (\sin^2 x - \cos^2 x)$.`,
          String.raw`Yarım açı özdeşliklerini kullanalım: $2\sin x \cos x = \sin 2x$ ve $\sin^2 x - \cos^2 x = -\cos 2x$.`,
          String.raw`Yerine koyarsak $y' = 2\sin 2x (-\cos 2x) = -\sin 4x$ elde edilir.`,
          String.raw`Sağlama: $\sin^4 x + \cos^4 x = 1 - 2\sin^2 x\cos^2 x = 1 - \frac{1}{2}\sin^2 2x = \frac{3}{4} + \frac{1}{4}\cos 4x$, bunun türevi de doğrudan $-\sin 4x$'tir.`,
        ],
        finalAnswer: String.raw`$y' = -\sin 4x$`,
      },
      {
        id: 'ch3-t4-we3',
        title: String.raw`Belirli Noktada Türev: $(\sec 6x)^{3/2}$`,
        problem: String.raw`$f(x) = (\sec 6x)^{3/2}$ fonksiyonu için $f'(\pi)$ değerini hesaplayınız.`,
        steps: [
          String.raw`$x = \pi$ civarında $\sec(6\pi) = \frac{1}{\cos 6\pi} = 1 > 0$ olduğundan fonksiyon tanımlı ve türevlenebilirdir.`,
          String.raw`Genel kuvvet ve zincir kuralıyla: $f'(x) = \frac{3}{2}(\sec 6x)^{1/2} \cdot (\sec 6x \tan 6x) \cdot 6 = 9(\sec 6x)^{3/2}\tan 6x$.`,
          String.raw`$x = \pi$ yazarsak: $f'(\pi) = 9(\sec 6\pi)^{3/2}\tan 6\pi = 9(1)^{3/2}\cdot 0 = 0$.`,
        ],
        finalAnswer: String.raw`$f'(\pi) = 0$`,
      },
      {
        id: 'ch3-t4-we4',
        title: String.raw`Bölüm Kuralında Zarif Sadeleşme`,
        problem: String.raw`$y = \dfrac{x\cos x - \sin x}{x\sin x + \cos x}$ fonksiyonunun türevini bulunuz.`,
        steps: [
          String.raw`Pay $u = x\cos x - \sin x$ için türev: $u' = (1\cdot\cos x - x\sin x) - \cos x = -x\sin x$.`,
          String.raw`Payda $v = x\sin x + \cos x$ için türev: $v' = (1\cdot\sin x + x\cos x) - \sin x = x\cos x$.`,
          String.raw`Bölüm kuralını uygulayalım: $y' = \frac{(-x\sin x)(x\sin x + \cos x) - (x\cos x - \sin x)(x\cos x)}{(x\sin x + \cos x)^2}$.`,
          String.raw`Payı açalım: $-x^2\sin^2 x - x\sin x\cos x - x^2\cos^2 x + x\sin x\cos x = -x^2(\sin^2 x + \cos^2 x) = -x^2$.`,
        ],
        finalAnswer: String.raw`$y' = \frac{-x^2}{(x\sin x + \cos x)^2}$`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t4-q1',
        difficulty: 'Temel',
        prompt: String.raw`$y = \tan x \sec x$ fonksiyonunun türevini hesaplayıp $\cos x$ ve $\sin x$ cinsinden yazınız.`,
        hint: String.raw`Çarpım kuralından sonra tüm terimleri $\sin x$ ve $\cos x$'e çevirin.`,
        answer: String.raw`$y' = \sec^3 x + \sec x\tan^2 x = \frac{1 + \sin^2 x}{\cos^3 x}$`,
        steps: [
          String.raw`Çarpım kuralı: $y' = \sec^2 x \cdot \sec x + \tan x \cdot (\sec x \tan x) = \sec x(\sec^2 x + \tan^2 x)$.`,
          String.raw`$\sec x = \frac{1}{\cos x}$ ve $\tan x = \frac{\sin x}{\cos x}$ yazalım: $\frac{1}{\cos x}\left(\frac{1}{\cos^2 x} + \frac{\sin^2 x}{\cos^2 x}\right) = \frac{1 + \sin^2 x}{\cos^3 x}$.`,
        ],
      },
      {
        id: 'ch3-t4-q2',
        difficulty: 'Orta',
        prompt: String.raw`$y = \dfrac{1}{3}\tan^3 x - \tan x + x$ fonksiyonunun türevini en sade biçimiyle bulunuz.`,
        hint: String.raw`$\sec^2 x$ ortak çarpanını alıp $\sec^2 x = 1 + \tan^2 x$ özdeşliğini kullanın.`,
        answer: String.raw`$y' = \tan^4 x$`,
        steps: [
          String.raw`Türev: $y' = \frac{1}{3}\cdot 3\tan^2 x\sec^2 x - \sec^2 x + 1 = \sec^2 x(\tan^2 x - 1) + 1$.`,
          String.raw`$\sec^2 x = \tan^2 x + 1$ yazalım: $(\tan^2 x + 1)(\tan^2 x - 1) + 1$.`,
          String.raw`İki kare farkıyla $(\tan^4 x - 1) + 1 = \tan^4 x$ bulunur.`,
        ],
      },
      {
        id: 'ch3-t4-q3',
        difficulty: 'Orta',
        prompt: String.raw`$g(x) = \dfrac{1}{\sin x + \cos x}$ fonksiyonu için $g'\!\left(\frac{\pi}{4}\right)$ değerini bulunuz.`,
        hint: String.raw`$(1/u)' = -u'/u^2$ kuralını kullanıp $\pi/4$ değerini yerine koyun.`,
        answer: String.raw`$g'\!\left(\frac{\pi}{4}\right) = 0$`,
        steps: [
          String.raw`$g'(x) = \frac{-(\cos x - \sin x)}{(\sin x + \cos x)^2} = \frac{\sin x - \cos x}{(\sin x + \cos x)^2}$.`,
          String.raw`$x = \frac{\pi}{4}$ için $\sin\frac{\pi}{4} = \cos\frac{\pi}{4} = \frac{\sqrt{2}}{2}$ olduğundan pay $0$, payda $(\sqrt{2})^2 = 2$'dir. Sonuç $0$.`,
        ],
      },
      {
        id: 'ch3-t4-q4',
        difficulty: 'İleri',
        prompt: String.raw`$k(x) = (\tan x)^7 + \tan 7x$ fonksiyonu için $k'\!\left(\frac{\pi}{4}\right)$ değerini hesaplayınız.`,
        hint: String.raw`İlk terimde dış katman $u^7$, ikinci terimde dış katman $\tan v$'dir; $\sec^2(7\pi/4) = 1 + \tan^2(7\pi/4)$ değerine dikkat edin.`,
        answer: String.raw`$k'\!\left(\frac{\pi}{4}\right) = 28$`,
        steps: [
          String.raw`Zincir kuralıyla: $k'(x) = 7\tan^6 x \cdot \sec^2 x + 7\sec^2(7x)$.`,
          String.raw`$x = \frac{\pi}{4}$ için $\tan\frac{\pi}{4} = 1$ ve $\sec^2\frac{\pi}{4} = 1 + 1^2 = 2$.`,
          String.raw`$\frac{7\pi}{4}$ dördüncü bölgededir: $\tan\frac{7\pi}{4} = -1$, dolayısıyla $\sec^2\frac{7\pi}{4} = 1 + (-1)^2 = 2$.`,
          String.raw`Toplam: $k'\!\left(\frac{\pi}{4}\right) = 7(1)^6(2) + 7(2) = 14 + 14 = 28$.`,
        ],
      },
    ],
  },
  {
    id: 'ch3-t5',
    chapterId: 'ch3',
    number: '3.5',
    title: 'Ters Trigonometrik Fonksiyonların Türevi',
    shortSummary:
      'arcsin, arccos, arctan, arccot türevlerinin türetilmesi ve tanım kümesi dikkat noktaları.',
    pdfPages: 'Kitap s. 128–132',
    blocks: [
      {
        type: 'heading',
        text: 'Temel Strateji: Ters Fonksiyon Kuralı + Pisagor Özdeşliği',
      },
      {
        type: 'paragraph',
        text: String.raw`Altı ters trigonometrik fonksiyonun türevlerini ezberlemek yerine, hepsini Bölüm 3.3'teki ters fonksiyon kuralıyla $(f^{-1})'(x) = \dfrac{1}{f'(y)}$ (burada $y = f^{-1}(x) \iff f(y) = x$) türetebiliriz. Adım her seferinde aynıdır: önce esas aralığı hatırlayarak trigonometrik fonksiyonun işaretini belirleyin, sonra Pisagor özdeşliğiyle (veya bir dik üçgen çizerek) $y$ cinsinden ifadeyi $x$ cinsine dönüştürün.`,
      },
      {
        type: 'heading',
        text: String.raw`1) $(\arcsin x)'$ ve $(\arccos x)'$ Türetimleri`,
      },
      {
        type: 'paragraph',
        text: String.raw`$y = \arcsin x$ fonksiyonu $x \in [-1, 1]$ için $y \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ değerlerini alır ve $\sin y = x$ eşdeğeridir. Bu aralıkta $\cos y \ge 0$ olduğu için $\sqrt{\cos^2 y} = \cos y$ pozitif işaretle çıkar:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(\arcsin x)' &= \frac{1}{(\sin y)'} = \frac{1}{\cos y} = \frac{1}{+\sqrt{1 - \sin^2 y}} = \frac{1}{\sqrt{1 - x^2}} \qquad (|x| < 1)
\end{aligned}`,
        caption: String.raw`$x = \pm 1$ uç noktalarında $\cos y = 0$ (payda sıfır) olduğundan türev yoktur; eğrinin uçlarda düşey teğeti vardır.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Benzer biçimde $y = \arccos x$ için $y \in [0, \pi]$ ve $\cos y = x$ olup bu aralıkta $\sin y \ge 0$'dır:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(\arccos x)' &= \frac{1}{(\cos y)'} = \frac{1}{-\sin y} = \frac{-1}{+\sqrt{1 - \cos^2 y}} = \frac{-1}{\sqrt{1 - x^2}} \qquad (|x| < 1)
\end{aligned}`,
        caption: String.raw`$\arcsin x + \arccos x = \frac{\pi}{2}$ özdeşliğinin iki yanının türevi alındığında toplamın $0$ olması da aynı sonucu doğrular.`,
      },
      {
        type: 'heading',
        text: String.raw`2) $(\arctan x)'$ ve $(\operatorname{arccot} x)'$ Türetimleri`,
      },
      {
        type: 'paragraph',
        text: String.raw`$y = \arctan x$ için $y \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ ve $\tan y = x$ olup $\arctan x$ tüm reel sayılarda tanımlıdır. $(\tan y)' = 1 + \tan^2 y$ olduğu için karekök bile gerekmez:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(\arctan x)' &= \frac{1}{(\tan y)'} = \frac{1}{1 + \tan^2 y} = \frac{1}{1 + x^2} && (x \in \mathbb{R}) \\[8pt]
(\operatorname{arccot} x)' &= \frac{1}{(\cot y)'} = \frac{1}{-(1 + \cot^2 y)} = \frac{-1}{1 + x^2} && (x \in \mathbb{R})
\end{aligned}`,
        caption: String.raw`Yine $\arctan x + \operatorname{arccot} x = \frac{\pi}{2}$ olduğundan türevleri birbirinin zıt işaretlisidir.`,
      },
      {
        type: 'heading',
        text: String.raw`3) $(\operatorname{arcsec} x)'$ ve $(\operatorname{arccsc} x)'$: Mutlak Değer $|x|$ Neden Var?`,
      },
      {
        type: 'paragraph',
        text: String.raw`Ters sekant fonksiyonu $y = \operatorname{arcsec} x$, Mustafa Balcı'daki standart tanıma göre $\sec : [0, \pi]\setminus\{\pi/2\} \to (-\infty, -1] \cup [1, \infty)$ fonksiyonunun tersidir (yani $\sec y = x$ ve $y \in [0, \pi]$, $y \neq \pi/2$). Türev kuralını uyguladığımızda $\tan y = \pm\sqrt{\sec^2 y - 1} = \pm\sqrt{x^2 - 1}$ belirsiz işaretiyle karşılaşırız:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(\operatorname{arcsec} x)' &= \frac{1}{(\sec y)'} = \frac{1}{\sec y \tan y} = \frac{1}{x \cdot \bigl(\pm\sqrt{x^2 - 1}\bigr)}
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`İşaret kararını $y$'nin bölgesi kesin olarak verir: $x > 1$ iken $0 < y < \frac{\pi}{2}$ (1. bölge), dolayısıyla $\tan y > 0$ olur ve $x\tan y = +x\sqrt{x^2 - 1} = |x|\sqrt{x^2 - 1}$ yazılır. $x < -1$ iken $\frac{\pi}{2} < y < \pi$ (2. bölge), dolayısıyla $\tan y < 0$ olur; iki negatif sayının çarpımı pozitif olduğundan $x\tan y = x(-\sqrt{x^2 - 1}) = (-x)\sqrt{x^2 - 1} = |x|\sqrt{x^2 - 1}$ yine pozitiftir! Geometrik olarak da $\operatorname{arcsec} x$ grafiğinin her iki kolu kesin artandır; bu yüzden türev her iki kolda da pozitif olmalıdır.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(\operatorname{arcsec} x)' &= \frac{1}{|x|\sqrt{x^2 - 1}} && (|x| > 1) \\[8pt]
(\operatorname{arccsc} x)' &= \frac{-1}{|x|\sqrt{x^2 - 1}} && (|x| > 1)
\end{aligned}`,
        caption: String.raw`Dikkat: $|x|$ işareti ancak $x$'in işareti bilindiğinde açılır ($x > 1$ için $x$, $x < -1$ için $-x$). $\operatorname{arccsc}$ için $\operatorname{arcsec} x + \operatorname{arccsc} x = \frac{\pi}{2}$ ilişkisi aynı eksi işareti verir.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Dik Üçgen ile Hızlı Kontrol',
        body: [
          String.raw`$\arcsin x = y \implies \sin y = \frac{x}{1}$ için karşı kenar $x$, hipotenüs $1$ ise komşu kenar Pisagor'dan $\sqrt{1 - x^2}$ bulunur, yani $\cos y = \sqrt{1 - x^2}$. $\arctan x = y \implies \tan y = \frac{x}{1}$ için karşı $x$, komşu $1$ ise hipotenüs $\sqrt{1 + x^2}$ olur; $\sec^2 y = 1 + x^2$. Türevleri akılda tutmanın en güvenilir yolu bu üçgenleri zihinde kurmaktır.`,
        ],
      },
      {
        type: 'heading',
        text: 'Zincir Kuralıyla Tam Özet Tablo',
      },
      {
        type: 'table',
        headers: ['Fonksiyon', 'Türevi ($u = u(x)$)', 'Açık türev aralığı'],
        rows: [
          [String.raw`$\arcsin u$`, String.raw`$\dfrac{u'}{\sqrt{1 - u^2}}$`, String.raw`$|u| < 1$`],
          [String.raw`$\arccos u$`, String.raw`$\dfrac{-u'}{\sqrt{1 - u^2}}$`, String.raw`$|u| < 1$`],
          [String.raw`$\arctan u$`, String.raw`$\dfrac{u'}{1 + u^2}$`, String.raw`$u \in \mathbb{R}$`],
          [String.raw`$\operatorname{arccot} u$`, String.raw`$\dfrac{-u'}{1 + u^2}$`, String.raw`$u \in \mathbb{R}$`],
          [String.raw`$\operatorname{arcsec} u$`, String.raw`$\dfrac{u'}{|u|\sqrt{u^2 - 1}}$`, String.raw`$|u| > 1$`],
          [String.raw`$\operatorname{arccsc} u$`, String.raw`$\dfrac{-u'}{|u|\sqrt{u^2 - 1}}$`, String.raw`$|u| > 1$`],
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Tanım Kümesi Uç Noktalarında Türev Yoktur',
        body: [
          String.raw`$\arcsin(u(x))$ ve $\arccos(u(x))$ türevlenirken yalnızca $|u(x)| \le 1$ değil, kesin eşitsizlik $|u(x)| < 1$ gerekir. Örneğin $f(x) = \arcsin(2x^2)$ fonksiyonu $x = 1/\sqrt{2}$ noktasında tanımlıdır ($\arcsin 1 = \pi/2$), ancak bu noktada $2x^2 = 1$ olduğundan hem payda $\sqrt{1 - 4x^4}$ sıfır olur hem de $x > 1/\sqrt{2}$ için fonksiyon tanımlı değildir. Dolayısıyla $f'(1/\sqrt{2})$ mevcut değildir.`,
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: String.raw`Yardımcı Bilgi: $\operatorname{arcsec}$ İçin İki Farklı Gelenek`,
        body: [
          String.raw`Bu derste ve Mustafa Balcı kitabında $\operatorname{arcsec} x$ görüntü kümesi $[0, \pi]\setminus\{\pi/2\}$ alınır ve türevde $|x|$ vardır. Bazı uluslararası kaynaklarda ise $|x| \ge 1$ için $[0, \pi/2) \cup [\pi, 3\pi/2)$ seçilir ve türevde $|x|$ yerine $x$ çıkar. Sınavda ders kitabının tanımını (mutlak değerli $\frac{1}{|x|\sqrt{x^2-1}}$ biçimini) esas alınız.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t5-we1',
        title: String.raw`Mutlak Değerin Rolü: $\operatorname{arcsec}(e^x)$ ve $\sqrt{x^2 - 1} - \operatorname{arcsec} x$`,
        problem: String.raw`(a) $y = \operatorname{arcsec}(e^x)$ ($x > 0$) türevini bulunuz. (b) $f(x) = \sqrt{x^2 - 1} - \operatorname{arcsec} x$ için $f'(\sqrt{2})$ ve $f'(-\sqrt{2})$ değerlerini hesaplayınız.`,
        steps: [
          String.raw`(a) Zincir kuralıyla: $y' = \frac{1}{|e^x|\sqrt{(e^x)^2 - 1}}\cdot (e^x)' = \frac{e^x}{|e^x|\sqrt{e^{2x} - 1}}$.`,
          String.raw`Her $x \in \mathbb{R}$ için $e^x > 0$ olduğundan $|e^x| = e^x$ sadeleşir; $e^x > 1$ yani $x > 0$ için karekök tanımlıdır: $y' = \frac{1}{\sqrt{e^{2x} - 1}}$.`,
          String.raw`(b) $|x| > 1$ için $f'(x) = \frac{2x}{2\sqrt{x^2 - 1}} - \frac{1}{|x|\sqrt{x^2 - 1}} = \frac{x}{\sqrt{x^2 - 1}} - \frac{1}{|x|\sqrt{x^2 - 1}}$.`,
          String.raw`$x = \sqrt{2}$ pozitif olduğundan $|\sqrt{2}| = \sqrt{2}$: $f'(\sqrt{2}) = \frac{\sqrt{2}}{\sqrt{2-1}} - \frac{1}{\sqrt{2}\cdot 1} = \sqrt{2} - \frac{1}{\sqrt{2}} = \frac{1}{\sqrt{2}}$.`,
          String.raw`$x = -\sqrt{2}$ negatif olduğundan $|-\sqrt{2}| = +\sqrt{2}$: $f'(-\sqrt{2}) = \frac{-\sqrt{2}}{1} - \frac{1}{\sqrt{2}\cdot 1} = -\frac{3}{\sqrt{2}}$.`,
        ],
        finalAnswer: String.raw`(a) $\frac{1}{\sqrt{e^{2x}-1}}$ ($x > 0$)  (b) $f'(\sqrt{2}) = \frac{1}{\sqrt{2}}$, $f'(-\sqrt{2}) = -\frac{3}{\sqrt{2}}$`,
      },
      {
        id: 'ch3-t5-we2',
        title: String.raw`Parametreli Sadeleşme: $a > 0$ İçin $x\sqrt{a^2 - x^2} + a^2\arcsin(x/a)$`,
        problem: String.raw`$a > 0$ sabiti ve $|x| < a$ için $y = x\sqrt{a^2 - x^2} + a^2\arcsin\!\left(\frac{x}{a}\right)$ fonksiyonunun türevini bulunuz.`,
        steps: [
          String.raw`İlk terime çarpım ve zincir kuralı, ikinci terime ters sinüs ve zincir kuralı uygulayalım:`,
          String.raw`$y' = \sqrt{a^2 - x^2} + x \cdot \frac{-2x}{2\sqrt{a^2 - x^2}} + a^2 \cdot \frac{1/a}{\sqrt{1 - (x/a)^2}}$.`,
          String.raw`$a > 0$ olduğundan $\sqrt{1 - x^2/a^2} = \frac{\sqrt{a^2 - x^2}}{a}$ yazılır ve üçüncü terim $\frac{a}{\sqrt{a^2 - x^2}/a} = \frac{a^2}{\sqrt{a^2 - x^2}}$ olur.`,
          String.raw`Paydayı $\sqrt{a^2 - x^2}$ olarak eşitleyelim: $y' = \frac{(a^2 - x^2) - x^2 + a^2}{\sqrt{a^2 - x^2}} = \frac{2(a^2 - x^2)}{\sqrt{a^2 - x^2}} = 2\sqrt{a^2 - x^2}$.`,
        ],
        finalAnswer: String.raw`$y' = 2\sqrt{a^2 - x^2}$`,
      },
      {
        id: 'ch3-t5-we3',
        title: String.raw`İlginç Bir Özdeşlik: $\arctan x - \operatorname{arccot}(1/x)$`,
        problem: String.raw`Önce $f(x) = \arctan(1/x)$ türevini ($x \neq 0$) ve $f'(1)$ değerini bulunuz; ardından $g(x) = \arctan x - \operatorname{arccot}(1/x)$ türevini hesaplayıp yorumlayınız.`,
        steps: [
          String.raw`$f'(x) = \frac{1}{1 + (1/x)^2}\cdot\left(-\frac{1}{x^2}\right) = \frac{-1/x^2}{(x^2 + 1)/x^2} = -\frac{1}{1 + x^2}$. Buradan $f'(1) = -\frac{1}{2}$.`,
          String.raw`Aynı mantıkla $\bigl(\operatorname{arccot}(1/x)\bigr)' = \frac{-1}{1 + (1/x)^2}\cdot\left(-\frac{1}{x^2}\right) = \frac{1}{1 + x^2}$.`,
          String.raw`Öyleyse her $x \neq 0$ için $g'(x) = \frac{1}{1+x^2} - \frac{1}{1+x^2} = 0$ bulunur.`,
          String.raw`Önemli yorum: $g'(x) = 0$ olması $g$'nin tüm $\mathbb{R}\setminus\{0\}$ üzerinde tek bir sabit olduğu anlamına gelmez, çünkü $x = 0$'da kopma vardır. $x > 0$ için $\operatorname{arccot}(1/x) = \arctan x$ olduğundan $g(x) = 0$; $x < 0$ için ise $\arctan x \in (-\pi/2, 0)$ ve $\operatorname{arccot}(1/x) \in (\pi/2, \pi)$ olduğundan $g(x) = -\pi$'dir.`,
        ],
        finalAnswer: String.raw`$f'(x) = -\frac{1}{1+x^2}$, $f'(1) = -\frac{1}{2}$, $g'(x) = 0$ ($x \neq 0$)`,
      },
      {
        id: 'ch3-t5-we4',
        title: String.raw`Uç Nokta Analizi: $\arcsin(2x^2)$ (Mustafa Balcı, Prob. 4a)`,
        problem: String.raw`$f(x) = \arcsin(2x^2)$ fonksiyonunun $x = \dfrac{1}{\sqrt{2}}$ noktasındaki türevini araştırınız.`,
        steps: [
          String.raw`Önce tanım kümesini bulalım: $-1 \le 2x^2 \le 1 \implies x^2 \le \frac{1}{2} \implies x \in \left[-\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right]$.`,
          String.raw`Açık $\left(-\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)$ aralığında zincir kuralıyla $f'(x) = \frac{4x}{\sqrt{1 - (2x^2)^2}} = \frac{4x}{\sqrt{1 - 4x^4}}$.`,
          String.raw`$x = \frac{1}{\sqrt{2}}$ yerine konulduğunda pay $2\sqrt{2} \neq 0$ iken payda $\sqrt{1 - 1} = 0$ olur; ayrıca $x \to (1/\sqrt{2})^-$ iken $f'(x) \to +\infty$'dur.`,
          String.raw`Fonksiyon $x > 1/\sqrt{2}$ için tanımlı bile değildir ve soldan eğim $+\infty$'a kaçar; dolayısıyla $f'\!\left(\frac{1}{\sqrt{2}}\right)$ yoktur.`,
        ],
        finalAnswer: String.raw`$f'\!\left(\frac{1}{\sqrt{2}}\right)$ yoktur (tanım kümesi uç noktası ve düşey teğet).`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t5-q1',
        difficulty: 'Temel',
        prompt: String.raw`$y = 5\arctan(3x)$ fonksiyonunun türevini bulunuz.`,
        hint: String.raw`$(\arctan u)' = \frac{u'}{1 + u^2}$ formülünde $u = 3x$ yazın.`,
        answer: String.raw`$y' = \frac{15}{1 + 9x^2}$`,
        steps: [
          String.raw`$y' = 5 \cdot \frac{(3x)'}{1 + (3x)^2} = 5 \cdot \frac{3}{1 + 9x^2} = \frac{15}{1 + 9x^2}$.`,
        ],
      },
      {
        id: 'ch3-t5-q2',
        difficulty: 'Orta',
        prompt: String.raw`$|x| < 1$ için $y = x\arcsin x + \sqrt{1 - x^2}$ fonksiyonunun türevini en sade biçimiyle bulunuz.`,
        hint: String.raw`İlk terimde çarpım kuralını, ikinci terimde zincir kuralını uygulayın; köklü kesirler birbirini götürecektir.`,
        answer: String.raw`$y' = \arcsin x$`,
        steps: [
          String.raw`$y' = 1\cdot\arcsin x + x\cdot\frac{1}{\sqrt{1 - x^2}} + \frac{-2x}{2\sqrt{1 - x^2}}$.`,
          String.raw`$\frac{x}{\sqrt{1-x^2}} - \frac{x}{\sqrt{1-x^2}} = 0$ sadeleşmesiyle geriye $y' = \arcsin x$ kalır.`,
        ],
      },
      {
        id: 'ch3-t5-q3',
        difficulty: 'Orta',
        prompt: String.raw`$|x| > 1$ için $y = \operatorname{arcsec}(x^2)$ fonksiyonunun türevini bulunuz.`,
        hint: String.raw`$u = x^2 > 0$ olduğundan $|x^2| = x^2$ eşitliğini kullanın; işaretin korunduğuna dikkat edin.`,
        answer: String.raw`$y' = \frac{2}{x\sqrt{x^4 - 1}}$`,
        steps: [
          String.raw`Zincir kuralıyla: $y' = \frac{(x^2)'}{|x^2|\sqrt{(x^2)^2 - 1}} = \frac{2x}{|x^2|\sqrt{x^4 - 1}}$.`,
          String.raw`Her reel $x$ için $x^2 \ge 0$ olduğundan $|x^2| = x^2$ olur; birer $x$ sadeleşir: $y' = \frac{2}{x\sqrt{x^4 - 1}}$.`,
          String.raw`Sağlama: $x < -1$ iken $x^2$ azaldığı ve $\operatorname{arcsec}$ arttığı için bileşke azalmalıdır; bulduğumuz $y'$ gerçekten negatiftir.`,
        ],
      },
      {
        id: 'ch3-t5-q4',
        difficulty: 'İleri',
        prompt: String.raw`$h(x) = 2\arctan\sqrt{\dfrac{2x + 1}{3}}$ fonksiyonu için $h'(4)$ değerini hesaplayınız.`,
        hint: String.raw`$u = \sqrt{\frac{2x+1}{3}}$ ara değişkenini tanımlayıp $x = 4$'te $u(4)$ ve $u'(4)$ değerlerini ayrı hesaplayın.`,
        answer: String.raw`$h'(4) = \frac{\sqrt{3}}{18}$`,
        steps: [
          String.raw`$x = 4$ iken $u(4) = \sqrt{\frac{9}{3}} = \sqrt{3}$ ve $u(4)^2 = 3$ olur.`,
          String.raw`$u'(x) = \frac{2/3}{2\sqrt{(2x+1)/3}} = \frac{1}{3\sqrt{(2x+1)/3}} \implies u'(4) = \frac{1}{3\sqrt{3}}$.`,
          String.raw`Zincir kuralıyla: $h'(4) = 2 \cdot \frac{1}{1 + u(4)^2} \cdot u'(4) = \frac{2}{1 + 3} \cdot \frac{1}{3\sqrt{3}} = \frac{1}{6\sqrt{3}} = \frac{\sqrt{3}}{18}$.`,
        ],
      },
      {
        id: 'ch3-t5-q5',
        difficulty: 'İleri',
        prompt: String.raw`$g(x) = \dfrac{1}{3}\arcsin\!\left(\dfrac{5\sin x + 4}{5 + 4\sin x}\right)$ fonksiyonu için $g'(0)$ değerini bulunuz ve neden $g'(\pi/2)$ değerinin var olmadığını kısaca açıklayınız.`,
        hint: String.raw`$u(x) = \frac{5\sin x + 4}{5 + 4\sin x}$ yazıp $u'(x)$'i bölüm kuralıyla sadeleştirin.`,
        answer: String.raw`$g'(0) = \frac{1}{5}$`,
        steps: [
          String.raw`$u(0) = \frac{0 + 4}{5 + 0} = \frac{4}{5}$, bu nedenle $\sqrt{1 - u(0)^2} = \sqrt{1 - \frac{16}{25}} = \sqrt{\frac{9}{25}} = \frac{3}{5}$.`,
          String.raw`Bölüm kuralıyla: $u'(x) = \frac{5\cos x(5 + 4\sin x) - 4\cos x(5\sin x + 4)}{(5 + 4\sin x)^2} = \frac{(25 - 16)\cos x}{(5 + 4\sin x)^2} = \frac{9\cos x}{(5 + 4\sin x)^2}$.`,
          String.raw`$x = 0$ için $u'(0) = \frac{9 \cdot 1}{5^2} = \frac{9}{25}$.`,
          String.raw`Zincir kuralıyla: $g'(0) = \frac{1}{3} \cdot \frac{1}{3/5} \cdot \frac{9}{25} = \frac{1}{3} \cdot \frac{5}{3} \cdot \frac{9}{25} = \frac{1}{5}$.`,
          String.raw`$x = \frac{\pi}{2}$ noktasında ise $u(\pi/2) = \frac{5 + 4}{5 + 4} = 1$ olur; bu değer $\arcsin$'in tanım kümesi uç noktası olduğundan $\sqrt{1 - u^2} = 0$ çıkar ve $g'(\pi/2)$ yoktur.`,
        ],
      },
    ],
  },
];
