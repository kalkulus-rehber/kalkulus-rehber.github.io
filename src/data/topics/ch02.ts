import type { TopicContent } from '../../types/curriculum';

export const CH02_TOPICS: TopicContent[] = [
  {
    id: 'ch2-t1',
    chapterId: 'ch2',
    number: '2.1',
    title: 'Limit Kavramı ve Limit Teoremleri',
    shortSummary: 'Epsilon-delta tanımı, limit kuralları, 0/0 ve sonsuzluk belirsizlikleri, sıkıştırma teoremi ve e limiti.',
    pdfPages: 'Kitap s. 81–85, 87–92, 94–96',
    blocks: [
      { type: 'heading', text: '1. Sayısal Sezgiden Kesin Tanıma' },
      {
        type: 'paragraph',
        text: String.raw`Bir fonksiyonun $x = a$ noktasındaki değerini doğrudan hesaplamak her zaman mümkün değildir; bazen payda sıfır olur, bazen de fonksiyon o noktada hiç tanımlanmamıştır. Limit, "$x = a$'da ne oluyor?" sorusunu değil, "$x$, $a$'ya her iki taraftan keyfi kadar yaklaştığında $f(x)$ hangi tek sayıya yaklaşıyor?" sorusunu yanıtlar.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Örneğin $f(x) = \frac{x^2 - 1}{x - 1}$ fonksiyonunu inceleyelim. $x = 1$ noktasında $\frac{0}{0}$ belirsizliği oluştuğu için $f(1)$ tanımsızdır. Ancak $x \ne 1$ olduğu sürece sadeleştirme yaparak $f(x) = x + 1$ elde ederiz. Aşağıdaki tablo, $x$'i $1$'e yaklaştırdığımızda değerlerin nasıl davrandığını gösterir:`,
      },
      {
        type: 'table',
        caption: String.raw`$f(x) = \frac{x^2 - 1}{x - 1}$ fonksiyonunun $x = 1$ çevresindeki değerleri`,
        headers: ['$x$ (soldan)', '$f(x)$', '$x$ (sağdan)', '$f(x)$'],
        rows: [
          ['$0.9$', '$1.9$', '$1.1$', '$2.1$'],
          ['$0.99$', '$1.99$', '$1.01$', '$2.01$'],
          ['$0.999$', '$1.999$', '$1.001$', '$2.001$'],
          ['$0.9999$', '$1.9999$', '$1.0001$', '$2.0001$'],
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`Görüldüğü gibi $f(1)$ tanımsız olsa bile, $x$ sayısı $1$'e ne kadar yaklaşırsa $f(x)$ de $2$ sayısına o kadar yaklaşır. Bu sezgisel gözlemi matematiksel kesinliğe kavuşturmak için Cauchy-Weierstrass'ın $\varepsilon$-$\delta$ (epsilon-delta) tanımı kullanılır.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: String.raw`Limitin $\varepsilon$-$\delta$ Tanımı`,
        body: [
          String.raw`$f$, $a$ noktasını içeren bir açık aralıkta (muhtemelen $a$ noktası hariç) tanımlı olsun. Eğer aşağıdaki koşul sağlanıyorsa $f$ fonksiyonunun $x \to a$ iken limiti $L$'dir denir:`,
          String.raw`Her $\varepsilon > 0$ sayısı için, $0 < |x - a| < \delta$ eşitsizliğini sağlayan her $x$ için $|f(x) - L| < \varepsilon$ olacak biçimde bir $\delta > 0$ sayısı bulunabiliyorsa $\lim_{x \to a} f(x) = L$ yazılır.`,
        ],
        latex: String.raw`\lim_{x \to a} f(x) = L \iff \forall \varepsilon > 0,\ \exists \delta > 0,\ \forall x:\ 0 < |x - a| < \delta \implies |f(x) - L| < \varepsilon`,
      },
      {
        type: 'list',
        items: [
          String.raw`$\forall \varepsilon > 0$: "Bize ne kadar dar bir dikey hata toleransı verirseniz verin" anlamına gelir. Sıra önemlidir; önce $\varepsilon$ belirlenir.`,
          String.raw`$\exists \delta > 0$: "O $\varepsilon$ değerine bağlı olarak yeterince dar bir yatay komşuluk yarıçapı bulabiliriz" demektir.`,
          String.raw`$0 < |x - a| < \delta$: Sağdaki $|x - a| < \delta$ koşulu $x$'i $(a - \delta, a + \delta)$ aralığına hapseder. Soldaki $0 < |x - a|$ koşulu ise özellikle $x = a$ noktasını dışarıda bırakır; böylece $f(a)$ değerinin tanımsız ya da $L$'den farklı olması limiti etkilemez.`,
          String.raw`$|f(x) - L| < \varepsilon$: Bu aralıktaki her $x$ için grafik $(L - \varepsilon, L + \varepsilon)$ yatay şeridinin içinde kalır.`,
        ],
      },
      {
        type: 'diagram',
        diagramId: 'epsilon-delta-box',
        caption: String.raw`Verilen $\varepsilon$ şeridine karşı grafiği içeride tutacak $\delta$ penceresinin seçimi ve $x = a$ noktasının dışarıda bırakılması.`,
      },
      { type: 'heading', text: '2. Açık Delta İnşası: Doğrusal ve İkinci Dereceden Örnekler' },
      {
        type: 'paragraph',
        text: String.raw`Bir $\varepsilon$-$\delta$ ispatında strateji iki adımdır: önce karalama çalışmasıyla $|f(x) - L|$ ifadesini $|x - a|$ çarpanına bağlayıp uygun bir $\delta$ adayı bulunur, ardından resmi ispatta bu $\delta$ seçilerek istenen eşitsizliğin gerçekten sağlandığı gösterilir. İkinci dereceden fonksiyonlarda $|x - a|$ dışındaki çarpan da $x$'e bağlıdır; bu çarpanı sınırlamak için önce $\delta \le 1$ gibi yardımcı bir üst sınır koyarız.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: String.raw`Neden $\delta = \min(1, \varepsilon/M)$ Seçilir?`,
        body: [
          String.raw`Örneğin $|x^2 + 3x - 4| = |x - 1|\,|x + 4|$ çarpanını kontrol etmek istiyoruz. Eğer $\delta \le 1$ seçersek $|x - 1| < 1$ olduğundan $0 < x < 2$ olur ve buradan $4 < x + 4 < 6$, yani $|x + 4| < 6$ elde edilir.`,
          String.raw`Bu durumda $|x - 1|\,|x + 4| < 6|x - 1|$ olur. Sağ tarafın $\varepsilon$'dan küçük kalması için $|x - 1| < \varepsilon/6$ isteriz. Her iki koşulun aynı anda sağlanması için $\delta = \min(1, \varepsilon/6)$ seçmek yeterlidir.`,
        ],
      },
      { type: 'heading', text: '3. Temel Limit Kuralları ve Toplam Kuralının İspatı' },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Limit Cebiri Kuralları (Teorem 2.1)',
        body: [
          String.raw`$\lim_{x \to a} f(x) = L$ ve $\lim_{x \to a} g(x) = M$ sonlu limitleri mevcut olsun, $c \in \mathbb{R}$ bir sabit olsun. Aşağıdaki eşitlikler geçerlidir:`,
        ],
        latex: String.raw`\begin{aligned}
\text{Sabit ve özdeşlik:}\quad & \lim_{x \to a} c = c, \qquad \lim_{x \to a} x = a \\
\text{Toplam ve fark:}\quad & \lim_{x \to a} [f(x) \pm g(x)] = L \pm M \\
\text{Çarpım ve sabit kat:}\quad & \lim_{x \to a} [c\,f(x)] = cL, \qquad \lim_{x \to a} [f(x)g(x)] = LM \\
\text{Bölüm ($M \ne 0$):}\quad & \lim_{x \to a} \frac{f(x)}{g(x)} = \frac{L}{M} \\
\text{Kuvvet ($n \in \mathbb{N}$):}\quad & \lim_{x \to a} [f(x)]^n = L^n \\
\text{Kök:}\quad & \lim_{x \to a} \sqrt[n]{f(x)} = \sqrt[n]{L} \quad (\text{$n$ çift ise } f(x) \ge 0 \text{ ve } L \ge 0)
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`Bu kuralların nasıl ispatlandığını görmek için toplam kuralını adım adım kanıtlayalım. Herhangi bir $\varepsilon > 0$ verildiğinde, iki ayrı $\varepsilon/2$ hatasını üçgen eşitsizliğiyle birleştiririz:`,
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`$\lim_{x \to a} f(x) = L$ olduğundan $\frac{\varepsilon}{2} > 0$ için, $0 < |x - a| < \delta_1 \implies |f(x) - L| < \frac{\varepsilon}{2}$ olacak biçimde $\delta_1 > 0$ vardır.`,
          String.raw`Benzer şekilde $\lim_{x \to a} g(x) = M$ olduğundan $\frac{\varepsilon}{2} > 0$ için, $0 < |x - a| < \delta_2 \implies |g(x) - M| < \frac{\varepsilon}{2}$ olacak biçimde $\delta_2 > 0$ vardır.`,
          String.raw`$\delta = \min(\delta_1, \delta_2)$ seçelim. $0 < |x - a| < \delta$ olduğunda hem $\delta_1$ hem $\delta_2$ koşulu aynı anda sağlanır.`,
          String.raw`Üçgen eşitsizliğiyle $|(f(x) + g(x)) - (L + M)| = |(f(x) - L) + (g(x) - M)| \le |f(x) - L| + |g(x) - M| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon$ elde edilir. İspat tamamlanır.`,
        ],
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Polinom ve Rasyonel Fonksiyonlarda Doğrudan Yerine Koyma',
        body: [
          String.raw`Limit kuralları art arda uygulandığında, her $P(x)$ polinomu için $\lim_{x \to a} P(x) = P(a)$ elde edilir. Rasyonel fonksiyonlarda ise $Q(a) \ne 0$ olmak koşuluyla $\lim_{x \to a} \frac{P(x)}{Q(x)} = \frac{P(a)}{Q(a)}$ yazılabilir.`,
        ],
      },
      { type: 'heading', text: '4. 0/0 Belirsizliği: Çarpanlara Ayırma ve Eşlenikle Rasyonelleştirme' },
      {
        type: 'paragraph',
        text: String.raw`Yerine koyma sonucunda $\frac{0}{0}$ çıkarsa bu bir sonuç değil, pay ve paydada ortak bir $(x - a)$ sıfır çarpanının gizlendiğini gösteren bir sinyaldir. Polinomlarda çarpanlara ayırma, köklü ifadelerde ise pay veya paydanın eşleniğiyle çarpma işlemi bu ortak çarpanı açığa çıkarır ve sadeleştirme yapılabilir hale getirir.`,
      },
      { type: 'heading', text: '5. Sonsuz Limitler ve Sonsuzda Limitler' },
      {
        type: 'paragraph',
        text: String.raw`Bir fonksiyon $x \to a$ iken herhangi bir sonlu sayıya yaklaşmak yerine sınırsız büyüyorsa $\lim_{x \to a} f(x) = +\infty$, sınırsız küçülüyorsa $\lim_{x \to a} f(x) = -\infty$ yazılır. Benzer biçimde $x$ sınırsız büyüdüğünde ($x \to +\infty$) veya küçüldüğünde ($x \to -\infty$) $f(x)$ bir $L$ sayısına yaklaşıyorsa bu yatay bir asimptota karşılık gelir.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Sonsuzda Limit ve Sonsuz Limit Tanımları',
        body: [
          String.raw`Yatay asimptotu belirleyen sonsuzda limit ve dikey asimptotu belirleyen sonsuz limit aşağıdaki gibi tanımlanır:`,
        ],
        latex: String.raw`\begin{aligned}
\lim_{x \to +\infty} f(x) = L &\iff \forall \varepsilon > 0,\ \exists M \in \mathbb{R},\ \forall x > M \implies |f(x) - L| < \varepsilon \\
\lim_{x \to a} f(x) = +\infty &\iff \forall B > 0,\ \exists \delta > 0,\ \forall x:\ 0 < |x - a| < \delta \implies f(x) > B
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`Rasyonel ifadelerde $\frac{\infty}{\infty}$ belirsizliği ortaya çıktığında, pay ve payda en yüksek dereceli terimle (baskın kuvvetle) bölünür. Bu işlem $\lim_{x \to \pm\infty} \frac{c}{x^k} = 0$ ($k > 0$) kuralını devreye sokar:`,
      },
      {
        type: 'formula',
        latex: String.raw`\lim_{x \to \infty} \frac{a_n x^n + \dots + a_0}{b_m x^m + \dots + b_0} = \begin{cases} 0, & n < m \\ \dfrac{a_n}{b_m}, & n = m \\ \operatorname{sgn}\!\left(\dfrac{a_n}{b_m}\right)\infty, & n > m \end{cases}`,
        caption: String.raw`$x \to -\infty$ durumunda $n > m$ ise işaret $(-1)^{n-m}\operatorname{sgn}(a_n/b_m)$ olarak belirlenir.`,
      },
      { type: 'heading', text: '6. Sonsuz Eksi Sonsuz Belirsizliği ve Çift Kök Tuzağı' },
      {
        type: 'paragraph',
        text: String.raw`$\infty - \infty$ biçimindeki limitlerde "iki sonsuz birbirini götürür ve sıfır olur" düşüncesi kesinlikle yanlıştır. Köklü ifadelerde bu belirsizlik genellikle ifadenin eşleniğiyle çarpılıp bölünerek $\frac{\infty}{\infty}$ biçimine dönüştürülür.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: String.raw`Klasik Tuzak: $x \to -\infty$ İken $\sqrt{x^2} = -x$`,
        body: [
          String.raw`Çift dereceli kök her zaman negatif olmayan sonuç üretir; yani $\sqrt{x^2} = |x|$ özdeşliği her reel sayı için geçerlidir.`,
          String.raw`$x \to +\infty$ iken $x > 0$ olduğundan $|x| = x$ olur. Ancak $x \to -\infty$ iken $x < 0$ olduğundan $|x| = -x$ yazılmalıdır! Bu eksi işaretini unutmak, limitin sonucunu tam ters işaretle bulmanıza yol açar.`,
        ],
        latex: String.raw`\sqrt{x^2 + bx} = \sqrt{x^2\!\left(1 + \frac{b}{x}\right)} = |x|\sqrt{1 + \frac{b}{x}} = \begin{cases} +x\sqrt{1 + \frac{b}{x}}, & x \to +\infty \\ -x\sqrt{1 + \frac{b}{x}}, & x \to -\infty \end{cases}`,
      },
      { type: 'heading', text: '7. Sıkıştırma (Sandviç) Teoremi' },
      {
        type: 'paragraph',
        text: String.raw`$\sin(1/x)$ gibi bir nokta çevresinde sonsuz kez salınan fonksiyonların limitini doğrudan bulamayız. Ancak bu salınımı $-1$ ile $+1$ arasında hapsedip önüne sıfıra giden bir çarpan koyarsak, fonksiyon iki bilinen sınır arasına sıkışır.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Sıkıştırma (Sandviç) Teoremi (Teorem 2.2)',
        body: [
          String.raw`$a$ noktasının bir delinmiş komşuluğundaki her $x$ için $g(x) \le f(x) \le h(x)$ eşitsizliği sağlanıyor ve $\lim_{x \to a} g(x) = \lim_{x \to a} h(x) = L$ ise, ortadaki fonksiyonun limiti de vardır ve $L$'ye eşittir.`,
          String.raw`Bu teoremin doğrudan bir sonucu olarak: $\lim_{x \to a} f(x) = 0$ ve $g$ fonksiyonu $a$'nın bir komşuluğunda sınırlı ($|g(x)| \le M$) ise $\lim_{x \to a} f(x)g(x) = 0$ olur. Örneğin $-|x| \le x\sin(1/x) \le |x|$ eşitsizliğiyle $\lim_{x \to 0} x\sin(1/x) = 0$ bulunur.`,
        ],
        latex: String.raw`g(x) \le f(x) \le h(x) \ \text{ve}\ \lim_{x \to a} g(x) = \lim_{x \to a} h(x) = L \implies \lim_{x \to a} f(x) = L`,
      },
      { type: 'heading', text: '8. e Sayısı ve 1 Üssü Sonsuz Belirsizliği' },
      {
        type: 'paragraph',
        text: String.raw`Tabanın $1$'e, üssün ise $\pm\infty$'a yaklaştığı durumlarda $1^\infty$ belirsizliği ortaya çıkar. Çünkü taban tam olarak $1$ değil, $1$'e çok yakın bir sayıdır ve çok büyük bir kuvvetle çarpıldığında bu küçük fark sonlu bir sayıya büyüyebilir. Temel referansımız Euler sayısı $e$'nin limit tanımıdır:`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: String.raw`$e$ Limiti ve $1^\infty$ Kuralı`,
        body: [
          String.raw`$\lim_{x \to \infty} u(x) = 0$, $\lim_{x \to \infty} v(x) = \pm\infty$ ve $\lim_{x \to \infty} u(x)v(x) = \lambda$ ise (benzer biçimde $x \to a$ için de geçerlidir):`,
        ],
        latex: String.raw`\begin{aligned}
\text{Temel tanım:}\quad & \lim_{x \to \infty} \left(1 + \frac{1}{x}\right)^x = e, \qquad \lim_{t \to 0} (1 + t)^{1/t} = e \\
\text{Genel kural:}\quad & \lim [1 + u(x)]^{v(x)} = e^{\,\lim u(x)v(x)} = e^{\lambda}
\end{aligned}`,
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t1-ex1',
        title: String.raw`Doğrusal Fonksiyonda $\varepsilon$-$\delta$ İspatı`,
        problem: String.raw`$\varepsilon$-$\delta$ yöntemini kullanarak $\lim_{x \to 1} (2x + 3) = 5$ eşitliğini gösteriniz.`,
        steps: [
          String.raw`Karalama çalışması: Verilen bir $\varepsilon > 0$ için $|f(x) - L| < \varepsilon$ eşitsizliğini inceleyelim: $|(2x + 3) - 5| = |2x - 2| = 2|x - 1| < \varepsilon$.`,
          String.raw`Buradan $|x - 1| < \frac{\varepsilon}{2}$ elde edilir. Bu ifade bize $\delta = \frac{\varepsilon}{2}$ seçimini önerir.`,
          String.raw`Resmi ispat: Herhangi bir $\varepsilon > 0$ verilsin ve $\delta = \frac{\varepsilon}{2} > 0$ seçelim.`,
          String.raw`$0 < |x - 1| < \delta$ eşitsizliğini sağlayan her $x$ için $|(2x + 3) - 5| = 2|x - 1| < 2\delta = 2\left(\frac{\varepsilon}{2}\right) = \varepsilon$ sağlanır.`,
        ],
        finalAnswer: String.raw`$\delta = \frac{\varepsilon}{2}$ seçildiğinde tanım sağlanır; dolayısıyla $\lim_{x \to 1} (2x + 3) = 5$.`,
      },
      {
        id: 'ch2-t1-ex2',
        title: String.raw`İkinci Dereceden Fonksiyonda Açık $\delta$ İnşası`,
        problem: String.raw`$\varepsilon$-$\delta$ tanımıyla $\lim_{x \to 1} (x^2 + 3x) = 4$ olduğunu ispatlayınız.`,
        steps: [
          String.raw`Önce $|f(x) - L|$ ifadesini çarpanlarına ayıralım: $|(x^2 + 3x) - 4| = |x^2 + 3x - 4| = |x - 1|\,|x + 4|$.`,
          String.raw`$|x + 4|$ çarpanını sabitlemek için başlangıçta $\delta \le 1$ kısıtı koyalım. $|x - 1| < 1 \iff -1 < x - 1 < 1 \iff 0 < x < 2$.`,
          String.raw`Bu aralığın her terimine $4$ eklersek $4 < x + 4 < 6$, dolayısıyla $|x + 4| < 6$ bulunur.`,
          String.raw`Böylece $\delta \le 1$ iken $|x - 1|\,|x + 4| < 6|x - 1|$ olur. Sağ tarafın $\varepsilon$'dan küçük kalması için $|x - 1| < \frac{\varepsilon}{6}$ gereklidir.`,
          String.raw`Resmi ispat: Verilen $\varepsilon > 0$ için $\delta = \min\!\left(1, \frac{\varepsilon}{6}\right) > 0$ seçelim. $0 < |x - 1| < \delta$ ise hem $|x - 1| < 1$ (dolayısıyla $|x + 4| < 6$) hem de $|x - 1| < \frac{\varepsilon}{6}$ sağlanır. O halde $|(x^2 + 3x) - 4| = |x - 1|\,|x + 4| < \frac{\varepsilon}{6} \cdot 6 = \varepsilon$.`,
        ],
        finalAnswer: String.raw`$\delta = \min\!\left(1, \frac{\varepsilon}{6}\right)$ seçilerek $\lim_{x \to 1} (x^2 + 3x) = 4$ kanıtlanır.`,
      },
      {
        id: 'ch2-t1-ex3',
        title: String.raw`0/0 Belirsizliğinde Eşlenikle Rasyonelleştirme`,
        problem: String.raw`$\lim_{x \to 0} \frac{\sqrt{x + 4} - 2}{x}$ limitini hesaplayınız.`,
        steps: [
          String.raw`$x = 0$ yazıldığında $\frac{\sqrt{4} - 2}{0} = \frac{0}{0}$ belirsizliği ortaya çıkar.`,
          String.raw`Payı rasyonelleştirmek için kesri payın eşleniği olan $\sqrt{x + 4} + 2$ ile çarpıp bölelim:`,
          String.raw`$\lim_{x \to 0} \frac{(\sqrt{x + 4} - 2)(\sqrt{x + 4} + 2)}{x(\sqrt{x + 4} + 2)} = \lim_{x \to 0} \frac{(x + 4) - 4}{x(\sqrt{x + 4} + 2)} = \lim_{x \to 0} \frac{x}{x(\sqrt{x + 4} + 2)}$.`,
          String.raw`Limit tanımında $x \ne 0$ olduğundan $x$ çarpanlarını sadeleştirebiliriz: $\lim_{x \to 0} \frac{1}{\sqrt{x + 4} + 2}$.`,
          String.raw`Limitin bölüm ve kök kurallarını uygulayarak $x = 0$ yerine koyalım: $\frac{1}{\sqrt{4} + 2} = \frac{1}{4}$.`,
        ],
        finalAnswer: String.raw`$\frac{1}{4}$`,
      },
      {
        id: 'ch2-t1-ex4',
        title: String.raw`$x \to -\infty$ İken $\infty - \infty$ ve Çift Kök İşareti`,
        problem: String.raw`$\lim_{x \to -\infty} \left(\sqrt{x^2 + 6x} + x\right)$ limitini bulunuz.`,
        steps: [
          String.raw`$x \to -\infty$ iken $\sqrt{x^2 + 6x} \to +\infty$ ve $x \to -\infty$ olduğundan $\infty - \infty$ belirsizliği vardır.`,
          String.raw`İfadeyi eşleniği olan $\sqrt{x^2 + 6x} - x$ ile çarpıp bölelim: $\lim_{x \to -\infty} \frac{(x^2 + 6x) - x^2}{\sqrt{x^2 + 6x} - x} = \lim_{x \to -\infty} \frac{6x}{\sqrt{x^2 + 6x} - x}$.`,
          String.raw`Kök içinde $x^2$ parantezine alalım: $\sqrt{x^2(1 + 6/x)} = |x|\sqrt{1 + 6/x}$.`,
          String.raw`$x \to -\infty$ olduğundan $x < 0$'dır ve $|x| = -x$ yazılmalıdır! Payda $-x\sqrt{1 + 6/x} - x = -x\left(\sqrt{1 + 6/x} + 1\right)$ olur.`,
          String.raw`Pay ve paydayı $x$ ile sadeleştirip $\lim_{x \to -\infty} \frac{6}{x} = 0$ kuralını uygulayalım: $\lim_{x \to -\infty} \frac{6}{-\sqrt{1 + 6/x} - 1} = \frac{6}{-1 - 1} = -3$.`,
        ],
        finalAnswer: String.raw`$-3$`,
      },
      {
        id: 'ch2-t1-ex5',
        title: String.raw`$1^\infty$ Belirsizliği ve $e$ Limiti`,
        problem: String.raw`$\lim_{x \to \infty} \left(\frac{x^2 + 2x + 3}{x^2 + 4}\right)^{2x + 3}$ limitini hesaplayınız.`,
        steps: [
          String.raw`$x \to \infty$ iken taban $\frac{x^2 + 2x + 3}{x^2 + 4} \to 1$, üs $2x + 3 \to +\infty$ olduğundan $1^\infty$ belirsizliği vardır.`,
          String.raw`Tabanı $1 + u(x)$ biçiminde yazmak için $1$ ekleyip çıkaralım: $\frac{x^2 + 2x + 3}{x^2 + 4} = 1 + \frac{x^2 + 2x + 3 - (x^2 + 4)}{x^2 + 4} = 1 + \frac{2x - 1}{x^2 + 4}$.`,
          String.raw`Buradan $u(x) = \frac{2x - 1}{x^2 + 4} \to 0$ ve $v(x) = 2x + 3 \to +\infty$ elde edilir.`,
          String.raw`$1^\infty$ kuralına göre üs limitini hesaplayalım: $\lim_{x \to \infty} u(x)v(x) = \lim_{x \to \infty} \frac{(2x - 1)(2x + 3)}{x^2 + 4} = \lim_{x \to \infty} \frac{4x^2 + 4x - 3}{x^2 + 4} = 4$.`,
          String.raw`Sonuç $e^{\lambda} = e^4$ olarak bulunur.`,
        ],
        finalAnswer: String.raw`$e^4$`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t1-q1',
        difficulty: 'Temel',
        prompt: String.raw`$\lim_{x \to 2} (3x - 1) = 5$ limitinde $\varepsilon = 0.06$ için $0 < |x - 2| < \delta \implies |(3x - 1) - 5| < 0.06$ koşulunu sağlayan en büyük $\delta > 0$ değerini bulunuz.`,
        hint: String.raw`$|(3x - 1) - 5|$ ifadesini $|x - 2|$ cinsinden yazın.`,
        answer: String.raw`$\delta = 0.02$`,
        steps: [
          String.raw`$|(3x - 1) - 5| = |3x - 6| = 3|x - 2|$ olur.`,
          String.raw`$3|x - 2| < 0.06$ eşitsizliğini $3$'e bölersek $|x - 2| < 0.02$ bulunur.`,
          String.raw`Dolayısıyla en büyük geçerli yarıçap $\delta = 0.02$ değeridir.`,
        ],
      },
      {
        id: 'ch2-t1-q2',
        difficulty: 'Temel',
        prompt: String.raw`$\lim_{x \to -3} \frac{x^2 + x - 6}{x^2 - 9}$ limitini hesaplayınız.`,
        hint: String.raw`Pay ve paydayı çarpanlarına ayırarak $(x + 3)$ ortak çarpanını sadeleştirin.`,
        answer: String.raw`$\frac{5}{6}$`,
        steps: [
          String.raw`$x = -3$ yerine konulduğunda $\frac{9 - 3 - 6}{9 - 9} = \frac{0}{0}$ belirsizliği çıkar.`,
          String.raw`Çarpanlara ayıralım: $\frac{(x + 3)(x - 2)}{(x + 3)(x - 3)}$.`,
          String.raw`$x \ne -3$ iken $(x + 3)$ sadeleşir: $\lim_{x \to -3} \frac{x - 2}{x - 3} = \frac{-3 - 2}{-3 - 3} = \frac{-5}{-6} = \frac{5}{6}$.`,
        ],
      },
      {
        id: 'ch2-t1-q3',
        difficulty: 'Orta',
        prompt: String.raw`$\lim_{x \to -\infty} \frac{3x - 5}{\sqrt{4x^2 + x}}$ limitini hesaplayınız.`,
        hint: String.raw`$x < 0$ olduğundan $\sqrt{x^2} = |x| = -x$ olduğunu unutmayın.`,
        answer: String.raw`$-\frac{3}{2}$`,
        steps: [
          String.raw`Paydada $x^2$ parantezine alalım: $\sqrt{4x^2 + x} = |x|\sqrt{4 + \frac{1}{x}}$.`,
          String.raw`$x \to -\infty$ iken $x < 0$ olduğu için $|x| = -x$ yazılır.`,
          String.raw`Pay ve paydayı $x$'e bölelim: $\lim_{x \to -\infty} \frac{3 - \frac{5}{x}}{-\sqrt{4 + \frac{1}{x}}} = \frac{3 - 0}{-\sqrt{4 + 0}} = -\frac{3}{2}$.`,
        ],
      },
      {
        id: 'ch2-t1-q4',
        difficulty: 'Orta',
        prompt: String.raw`Sıkıştırma (Sandviç) Teoremi kullanarak $\lim_{x \to 0} x^2 \cos\!\left(\frac{3}{x}\right)$ limitini bulunuz.`,
        hint: String.raw`$\cos$ fonksiyonu her zaman $[-1, 1]$ aralığındadır.`,
        answer: String.raw`$0$`,
        steps: [
          String.raw`$x \ne 0$ için $-1 \le \cos\!\left(\frac{3}{x}\right) \le 1$ eşitsizliği geçerlidir.`,
          String.raw`$x^2 > 0$ ile tüm tarafları çarpalım (eşitsizlik yön değiştirmez): $-x^2 \le x^2 \cos\!\left(\frac{3}{x}\right) \le x^2$.`,
          String.raw`$\lim_{x \to 0} (-x^2) = 0$ ve $\lim_{x \to 0} x^2 = 0$ olduğundan Sıkıştırma Teoremi gereği $\lim_{x \to 0} x^2 \cos\!\left(\frac{3}{x}\right) = 0$.`,
        ],
      },
      {
        id: 'ch2-t1-q5',
        difficulty: 'İleri',
        prompt: String.raw`$\lim_{x \to 0} (1 + 5x)^{2/x}$ limitini hesaplayınız.`,
        hint: String.raw`$t = \frac{1}{x}$ dönüşümü yapın veya $1^\infty$ kuralını doğrudan uygulayın.`,
        answer: String.raw`$e^{10}$`,
        steps: [
          String.raw`$x \to 0$ iken taban $1 + 5x \to 1$ ve üs $\frac{2}{x} \to \pm\infty$ olduğundan $1^\infty$ belirsizliği vardır.`,
          String.raw`$t = \frac{1}{x}$ dönüşümüyle $x \to 0$ durumunda $|t| \to \infty$ olur: $\lim_{|t| \to \infty} \left(1 + \frac{5}{t}\right)^{2t}$.`,
          String.raw`$u(t) = \frac{5}{t}$ ve $v(t) = 2t$ için $u(t)v(t) = 10$ sabittir.`,
          String.raw`Her iki yönde ($t \to +\infty$ ve $t \to -\infty$) sonuç $e^{10}$ olarak elde edilir.`,
        ],
      },
    ],
  },
  {
    id: 'ch2-t2',
    chapterId: 'ch2',
    number: '2.2',
    title: 'Sağ ve Sol Taraflı Limitler',
    shortSummary: 'Tek taraflı limit tanımı, limitin varlık şartı, parçalı/mutlak değer/sgn/tam değer limitleri.',
    pdfPages: 'Kitap s. 86–87',
    blocks: [
      { type: 'heading', text: '1. Neden Tek Taraflı Limite İhtiyaç Duyarız?' },
      {
        type: 'paragraph',
        text: String.raw`İki taraflı limit, $x$'in $a$ noktasına hem soldan hem sağdan yaklaşırken aynı değere yönelmesini şart koşar. Ancak pek çok fonksiyonda sol ve sağ davranış farklıdır: parçalı fonksiyonların kırılma noktalarında, mutlak değer ve tam değer fonksiyonlarında, ya da yalnızca $[a, b]$ gibi kapalı bir aralıkta tanımlı bir fonksiyonun uç noktalarında ($a$'ya yalnızca sağdan, $b$'ye yalnızca soldan yaklaşılabilir) tek taraflı limit kullanmak zorunludur.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Sağdan ve Soldan Limit Tanımı',
        body: [
          String.raw`$x > a$ iken $x$'in $a$'ya yaklaşmasına sağdan yaklaşma ($x \to a^+$), $x < a$ iken yaklaşmasına soldan yaklaşma ($x \to a^-$) denir. Kesin $\varepsilon$-$\delta$ tanımları şöyledir:`,
        ],
        latex: String.raw`\begin{aligned}
\lim_{x \to a^+} f(x) = L_1 &\iff \forall \varepsilon > 0,\ \exists \delta > 0:\ a < x < a + \delta \implies |f(x) - L_1| < \varepsilon \\
\lim_{x \to a^-} f(x) = L_2 &\iff \forall \varepsilon > 0,\ \exists \delta > 0:\ a - \delta < x < a \implies |f(x) - L_2| < \varepsilon
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'İki Taraflı Limitin Varlık Şartı',
        body: [
          String.raw`Bir fonksiyonun $x = a$ noktasında limitinin olması için sol ve sağ limitlerin ikisinin de var olması ve birbirine eşit olması gerekir ve yeterlidir. Dikkat edin: $f(a)$ değerinin bu sayıyla eşit olması (hatta tanımlı olması) limit için şart değildir.`,
        ],
        latex: String.raw`\lim_{x \to a} f(x) = L \iff \lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = L`,
      },
      {
        type: 'diagram',
        diagramId: 'one-sided-jump',
        caption: String.raw`Sıçrama noktasında sağ limit $L^+$ ve sol limit $L^-$ ayrı ayrı mevcuttur; ancak $L^- \ne L^+$ olduğu için iki taraflı limit yoktur.`,
      },
      { type: 'heading', text: '2. Mutlak Değer, İşaret (sgn) ve Tam Değer Fonksiyonları' },
      {
        type: 'paragraph',
        text: String.raw`Tek taraflı limit almanın altın kuralı, $x$'in hangi tarafta kaldığını sabitleyip mutlak değer, işaret veya tam değer sembolünü önce cebirsel olarak kaldırmaktır:`,
      },
      {
        type: 'list',
        items: [
          String.raw`Mutlak değer: $x \to a^+$ iken $x - a > 0$ olduğundan $|x - a| = x - a$; $x \to a^-$ iken $x - a < 0$ olduğundan $|x - a| = -(x - a)$. Bu nedenle $\lim_{x \to a^+} \frac{|x - a|}{x - a} = 1$ ve $\lim_{x \to a^-} \frac{|x - a|}{x - a} = -1$ olur.`,
          String.raw`İşaret fonksiyonu $\operatorname{sgn}(x)$: $\lim_{x \to 0^+} \operatorname{sgn}(x) = +1$, $\lim_{x \to 0^-} \operatorname{sgn}(x) = -1$ ve iki taraflı limit yoktur.`,
          String.raw`Tam değer fonksiyonu $[\![x]\!]$: Her $n \in \mathbb{Z}$ tam sayısı için $n$'nin hemen sağında ($n < x < n+1$) $[\![x]\!] = n$, hemen solunda ($n-1 < x < n$) $[\![x]\!] = n - 1$ olur. Yani $\lim_{x \to n^+} [\![x]\!] = n$ ve $\lim_{x \to n^-} [\![x]\!] = n - 1$ iken, tam sayı olmayan her $c \notin \mathbb{Z}$ için $\lim_{x \to c} [\![x]\!] = [\![c]\!]$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: String.raw`Tam Değerde İşaret Dikkat: $[\![-x]\!]$`,
        body: [
          String.raw`$x$, bir $n$ tam sayısına sağdan yaklaşırsa ($x = n + 0.01$), $-x = -n - 0.01$ sayısı $-n$ sayısının hemen solunda kalır. Dolayısıyla $[\![-x]\!] = -n - 1$ olur.`,
          String.raw`Benzer biçimde $x \to n^-$ iken $-x \to (-n)^+$ olduğundan $[\![-x]\!] = -n$ bulunur. Mutlak olarak sayı doğrusu üzerinde bir test değeri seçmek hatayı sıfıra indirir.`,
        ],
      },
      { type: 'heading', text: '3. Parçalı Fonksiyonlarda Limit ve Uç Noktalar' },
      {
        type: 'paragraph',
        text: String.raw`Parçalı tanımlı bir fonksiyonun tanımının değiştiği kritik bir $a$ noktasında limit araştırırken, $x < a$ için geçerli olan formülle sol limit, $x > a$ için geçerli olan formülle sağ limit ayrı ayrı hesaplanır. $x = a$ satırındaki değer yalnızca süreklilik incelerken kullanılır; limitin varlığını veya değerini etkilemez.`,
      },
      { type: 'heading', text: '4. $e^{1/x}$ Tipindeki Üstel Tek Taraflı Limitler' },
      {
        type: 'paragraph',
        text: String.raw`Üstte $\frac{1}{x}$ ifadesi bulunan üstel fonksiyonlarda $x = 0$'a sağdan ve soldan yaklaşmak dramatik olarak farklı sonuçlar üretir. Çünkü $x \to 0^+$ iken $\frac{1}{x} \to +\infty$, $x \to 0^-$ iken $\frac{1}{x} \to -\infty$ olur:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\lim_{x \to 0^+} e^{1/x} &= +\infty, \qquad & \lim_{x \to 0^-} e^{1/x} &= 0 \\
\lim_{x \to 0^+} \frac{1}{1 + e^{1/x}} &= 0, \qquad & \lim_{x \to 0^-} \frac{1}{1 + e^{1/x}} &= 1
\end{aligned}`,
        caption: String.raw`$a > 1$ olan her $a^{1/x}$ tabanı için aynı davranış geçerlidir ($0 < a < 1$ ise yönler yer değiştirir).`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: String.raw`Yaygın Hata: $\lim_{x \to 0} e^{1/x}$ İçin "Sonsuz" Demek`,
        body: [
          String.raw`$\lim_{x \to 0} e^{1/x}$ ifadesinde sağ limit $+\infty$ iken sol limit $0$'dır. İki taraf aynı yöne gitmediği için bu limit $+\infty$ değildir; doğrudan "limit yoktur" denmelidir.`,
        ],
      },
      {
        type: 'heading',
        text: '5. Özet Karşılaştırma ve Çözüm Stratejisi',
      },
      {
        type: 'table',
        caption: 'Tek taraflı limitlerde sık karşılaşılan kritik fonksiyonlar',
        headers: ['İfade', 'Nokta', 'Sol Limit', 'Sağ Limit', 'İki Taraflı Limit'],
        rows: [
          [String.raw`$\dfrac{|x - a|}{x - a}$`, '$a$', '$-1$', '$+1$', 'Yok'],
          [String.raw`$\operatorname{sgn}(x)$`, '$0$', '$-1$', '$+1$', 'Yok'],
          [String.raw`$[\![x]\!]$`, String.raw`$n \in \mathbb{Z}$`, '$n - 1$', '$n$', 'Yok'],
          [String.raw`$[\![-x]\!]$`, String.raw`$n \in \mathbb{Z}$`, '$-n$', '$-n - 1$', 'Yok'],
          [String.raw`$e^{1/x}$`, '$0$', '$0$', String.raw`$+\infty$`, 'Yok'],
          [String.raw`$\dfrac{1}{1 + 2^{1/x}}$`, '$0$', '$1$', '$0$', 'Yok'],
        ],
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Uç Noktalarda Tek Taraflı Limit Kuralı',
        body: [
          String.raw`Bir $f$ fonksiyonu yalnızca $[a, b]$ kapalı aralığında tanımlıysa (örneğin $f(x) = \sqrt{b - x}$ veya $f(x) = \sqrt{x - a}$), $a$'ya yalnızca sağdan ve $b$'ye yalnızca soldan yaklaşılabilir. Bu durumda $\lim_{x \to a} f(x) = \lim_{x \to a^+} f(x)$ ve $\lim_{x \to b} f(x) = \lim_{x \to b^-} f(x)$ kabul edilir.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t2-ex1',
        title: 'Parçalı Fonksiyonda Limitin Varlığı İçin Parametre',
        problem: String.raw`$f(x) = \begin{cases} mx + n, & x > -1 \\ 3, & x = -1 \\ mx + 2, & x < -1 \end{cases}$ fonksiyonunun $x = -1$ noktasında limitinin olması için $m$ ve $n$ ne olmalıdır?`,
        steps: [
          String.raw`Sağ limiti hesaplamak için $x > -1$ dalını kullanalım: $\lim_{x \to -1^+} f(x) = \lim_{x \to -1^+} (mx + n) = -m + n$.`,
          String.raw`Sol limiti hesaplamak için $x < -1$ dalını kullanalım: $\lim_{x \to -1^-} f(x) = \lim_{x \to -1^-} (mx + 2) = -m + 2$.`,
          String.raw`Limitin varlık şartı gereği sağ ve sol limitler eşit olmalıdır: $-m + n = -m + 2$.`,
          String.raw`Her iki taraftan $-m$ sadeleştiğinde $n = 2$ bulunur. $m$ parametresi ise herhangi bir reel sayı olabilir.`,
          String.raw`Not: $f(-1) = 3$ değeri limitin varlığını etkilemez; sadece $x = -1$ noktasındaki değerdir.`,
        ],
        finalAnswer: String.raw`$n = 2$ ve $m \in \mathbb{R}$ (serbest)`,
      },
      {
        id: 'ch2-t2-ex2',
        title: String.raw`Mutlak Değer ve İşaret ($\operatorname{sgn}$) Limitlerinin Karşılaştırılması`,
        problem: String.raw`$\lim_{x \to 2} \frac{|x - 2|}{x - 2}$ ve $\lim_{x \to 0} x^2 \operatorname{sgn}(x)$ limitlerinin varlığını inceleyiniz.`,
        steps: [
          String.raw`İlk limit için $x = 2$'ye sağdan bakalım: $x > 2 \implies |x - 2| = x - 2$, dolayısıyla $\lim_{x \to 2^+} \frac{x - 2}{x - 2} = 1$.`,
          String.raw`Soldan bakalım: $x < 2 \implies |x - 2| = -(x - 2)$, dolayısıyla $\lim_{x \to 2^-} \frac{-(x - 2)}{x - 2} = -1$.`,
          String.raw`Sağ ve sol limitler ($1 \ne -1$) farklı olduğundan $\lim_{x \to 2} \frac{|x - 2|}{x - 2}$ mevcut değildir.`,
          String.raw`İkinci limit için: $x \to 0^+$ iken $\operatorname{sgn}(x) = 1$, dolayısıyla $\lim_{x \to 0^+} x^2 \cdot 1 = 0$.`,
          String.raw`$x \to 0^-$ iken $\operatorname{sgn}(x) = -1$, dolayısıyla $\lim_{x \to 0^-} x^2 \cdot (-1) = 0$. İki tek taraflı limit de $0$ olduğundan $\lim_{x \to 0} x^2 \operatorname{sgn}(x) = 0$ mevcuttur.`,
        ],
        finalAnswer: String.raw`$\lim_{x \to 2} \frac{|x - 2|}{x - 2}$ yoktur; $\lim_{x \to 0} x^2 \operatorname{sgn}(x) = 0$.`,
      },
      {
        id: 'ch2-t2-ex3',
        title: String.raw`Tam Değer Fonksiyonunda Tam Sayı ve Ara Nokta`,
        problem: String.raw`$f(x) = x - [\![x]\!]$ fonksiyonunun $x = 2$ ve $x = \frac{3}{2}$ noktalarındaki limitlerini bulunuz.`,
        steps: [
          String.raw`$x = 2$ noktasında sağdan yaklaşalım: $2 < x < 3$ için $[\![x]\!] = 2$ olduğundan $\lim_{x \to 2^+} (x - [\![x]\!]) = \lim_{x \to 2^+} (x - 2) = 2 - 2 = 0$.`,
          String.raw`Soldan yaklaşalım: $1 < x < 2$ için $[\![x]\!] = 1$ olduğundan $\lim_{x \to 2^-} (x - [\![x]\!]) = \lim_{x \to 2^-} (x - 1) = 2 - 1 = 1$.`,
          String.raw`$0 \ne 1$ olduğundan $x = 2$ noktasında limit yoktur.`,
          String.raw`$x = \frac{3}{2}$ noktası bir tam sayı değildir; $1 < x < 2$ komşuluğunun hem solunda hem sağında $[\![x]\!] = 1$ sabittir.`,
          String.raw`Dolayısıyla $\lim_{x \to (3/2)^+} (x - 1) = \lim_{x \to (3/2)^-} (x - 1) = \frac{3}{2} - 1 = \frac{1}{2}$ bulunur.`,
        ],
        finalAnswer: String.raw`$x = 2$'de limit yoktur; $\lim_{x \to 3/2} (x - [\![x]\!]) = \frac{1}{2}$.`,
      },
      {
        id: 'ch2-t2-ex4',
        title: String.raw`$1/(1 + 2^{1/x})$ Fonksiyonunun Tek Taraflı Limitleri`,
        problem: String.raw`$\lim_{x \to 0^+} \frac{1}{1 + 2^{1/x}}$ ve $\lim_{x \to 0^-} \frac{1}{1 + 2^{1/x}}$ limitlerini hesaplayınız; $x = 0$ noktasında limit var mıdır?`,
        steps: [
          String.raw`$x \to 0^+$ iken $x$ pozitif olarak küçülür, dolayısıyla $\frac{1}{x} \to +\infty$ olur.`,
          String.raw`$2 > 1$ tabanı için $\lim_{x \to 0^+} 2^{1/x} = +\infty$ olduğundan payda sınırsız büyür ve $\lim_{x \to 0^+} \frac{1}{1 + 2^{1/x}} = 0$ bulunur.`,
          String.raw`$x \to 0^-$ iken $x$ negatif olarak sıfıra yaklaşır, dolayısıyla $\frac{1}{x} \to -\infty$ olur.`,
          String.raw`Buradan $\lim_{x \to 0^-} 2^{1/x} = 0$ elde edilir; böylece $\lim_{x \to 0^-} \frac{1}{1 + 2^{1/x}} = \frac{1}{1 + 0} = 1$.`,
          String.raw`Sağ ve sol limitler farklı ($0 \ne 1$) olduğundan $x = 0$ noktasında iki taraflı limit yoktur.`,
        ],
        finalAnswer: String.raw`Sağ limit $0$, sol limit $1$; $x = 0$'da iki taraflı limit yoktur.`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t2-q1',
        difficulty: 'Temel',
        prompt: String.raw`$\lim_{x \to 3^-} \frac{x^2 - 9}{|x - 3|}$ limitini hesaplayınız.`,
        hint: String.raw`$x < 3$ için $x - 3$ ifadesinin işaretini belirleyerek mutlak değeri kaldırın.`,
        answer: String.raw`$-6$`,
        steps: [
          String.raw`$x \to 3^-$ olduğundan $x < 3$, yani $x - 3 < 0$ olur.`,
          String.raw`Mutlak değer tanımı gereği $|x - 3| = -(x - 3)$ yazılır.`,
          String.raw`Payı çarpanlarına ayıralım: $\frac{(x - 3)(x + 3)}{-(x - 3)} = -(x + 3)$.`,
          String.raw`Limit alırsak $\lim_{x \to 3^-} [-(x + 3)] = -(3 + 3) = -6$.`,
        ],
      },
      {
        id: 'ch2-t2-q2',
        difficulty: 'Temel',
        prompt: String.raw`$\lim_{x \to 4^+} [\![x]\!]$ ve $\lim_{x \to 4^-} [\![x]\!]$ limitlerini bularak $x = 4$ noktasında iki taraflı limitin var olup olmadığını belirtiniz.`,
        hint: String.raw`$4$'ün hemen sağında ($4.01$) ve hemen solunda ($3.99$) tam değerin ne olduğunu kontrol edin.`,
        answer: String.raw`Sağ limit $4$, sol limit $3$; limit yoktur.`,
        steps: [
          String.raw`$4 < x < 5$ için $[\![x]\!] = 4$ olduğundan $\lim_{x \to 4^+} [\![x]\!] = 4$.`,
          String.raw`$3 < x < 4$ için $[\![x]\!] = 3$ olduğundan $\lim_{x \to 4^-} [\![x]\!] = 3$.`,
          String.raw`Sağ ve sol limitler birbirine eşit olmadığından ($4 \ne 3$) $\lim_{x \to 4} [\![x]\!]$ mevcut değildir.`,
        ],
      },
      {
        id: 'ch2-t2-q3',
        difficulty: 'Orta',
        prompt: String.raw`$\lim_{x \to 0^+} \frac{e^{1/x} - 1}{e^{1/x} + 1}$ ve $\lim_{x \to 0^-} \frac{e^{1/x} - 1}{e^{1/x} + 1}$ limitlerini hesaplayınız.`,
        hint: String.raw`Sağ limit için pay ve paydayı $e^{1/x}$ ile bölün; sol limit için $e^{1/x} \to 0$ özelliğini doğrudan kullanın.`,
        answer: String.raw`Sağ limit $1$, sol limit $-1$`,
        steps: [
          String.raw`$x \to 0^+$ iken $e^{1/x} \to +\infty$ ($\frac{\infty}{\infty}$ belirsizliği). Pay ve paydayı $e^{1/x}$ ile bölelim: $\frac{1 - e^{-1/x}}{1 + e^{-1/x}}$.`,
          String.raw`$x \to 0^+$ iken $e^{-1/x} \to 0$ olduğundan sağ limit $\frac{1 - 0}{1 + 0} = 1$ olur.`,
          String.raw`$x \to 0^-$ iken $\frac{1}{x} \to -\infty$ ve $e^{1/x} \to 0$ olduğundan sol limit $\frac{0 - 1}{0 + 1} = -1$ bulunur.`,
        ],
      },
      {
        id: 'ch2-t2-q4',
        difficulty: 'İleri',
        prompt: String.raw`$\lim_{x \to 2} \bigl([\![x]\!] + [\![-x]\!]\bigr)$ limitinin varlığını araştırınız ve varsa değerini bulunuz.`,
        hint: String.raw`$x \in (1, 2)$ ve $x \in (2, 3)$ aralıklarında $-x$ değerinin hangi tam sayılar arasında kaldığına bakın.`,
        answer: String.raw`Limit vardır ve $-1$'dir.`,
        steps: [
          String.raw`Soldan yaklaşma: $1 < x < 2$ iken $[\![x]\!] = 1$ ve $-2 < -x < -1$ olduğundan $[\![-x]\!] = -2$. Toplam $1 + (-2) = -1$ olur.`,
          String.raw`Sağdan yaklaşma: $2 < x < 3$ iken $[\![x]\!] = 2$ ve $-3 < -x < -2$ olduğundan $[\![-x]\!] = -3$. Toplam $2 + (-3) = -1$ olur.`,
          String.raw`Hem sol hem sağ limit $-1$'e eşit olduğundan $\lim_{x \to 2} ([\![x]\!] + [\![-x]\!]) = -1$ mevcuttur.`,
          String.raw`İlginç gözlem: Fonksiyonun $x = 2$'deki değeri $[\![2]\!] + [\![-2]\!] = 2 - 2 = 0$'dır, yani limitten farklıdır!`,
        ],
      },
    ],
  },
  {
    id: 'ch2-t3',
    chapterId: 'ch2',
    number: '2.3',
    title: 'Bazı Trigonometrik Limitler',
    shortSummary: 'sin(x)/x limitinin geometrik ispatı ve türevli trigonometrik limit teknikleri.',
    pdfPages: 'Kitap s. 93–94',
    blocks: [
      { type: 'heading', text: '1. Temel Trigonometrik Limitin Geometrik İspatı' },
      {
        type: 'paragraph',
        text: String.raw`$\lim_{\theta \to 0} \frac{\sin\theta}{\theta}$ ifadesi doğrudan yerine koyulduğunda $\frac{0}{0}$ belirsizliği verir ve cebirsel çarpanlara ayırma burada işe yaramaz. Bu yüzden birim çember üzerindeki alan karşılaştırmasından ve Sıkıştırma Teoreminden yararlanırız. Bu ispatın geçerli olması için $\theta$ açısının mutlaka radyan cinsinden ölçülmesi gerekir.`,
      },
      {
        type: 'diagram',
        diagramId: 'sinx-over-x-sector',
        caption: String.raw`Birim çemberde $\triangle OBH$, $OBA$ daire dilimi ve $\triangle OCA$ dik üçgeninin alan sıralaması.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: String.raw`$\lim_{\theta \to 0} \frac{\sin\theta}{\theta} = 1$ (Radyan)`,
        body: [
          String.raw`Önce $0 < \theta < \frac{\pi}{2}$ alalım. Birim çemberde ($r = 1$) iç içe geçen üç şeklin alanlarını karşılaştıralım: $OH = \cos\theta$, $BH = \sin\theta$, $OA = 1$ ve $AC = \tan\theta$.`,
        ],
        latex: String.raw`\begin{aligned}
\text{Alan}(\triangle OBH) &< \text{Alan}(\text{daire dilimi } OBA) < \text{Alan}(\triangle OCA) \\
\frac{1}{2}\cos\theta\sin\theta &< \frac{1}{2}\theta < \frac{1}{2}\cdot 1\cdot\tan\theta \\
\cos\theta &< \frac{\theta}{\sin\theta} < \frac{1}{\cos\theta} \qquad \left(\frac{2}{\sin\theta} > 0 \text{ ile çarptık}\right)
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`$\theta \to 0^+$ iken $\lim_{\theta \to 0^+} \cos\theta = 1$ ve $\lim_{\theta \to 0^+} \frac{1}{\cos\theta} = 1$ olduğundan Sıkıştırma Teoremi gereği $\lim_{\theta \to 0^+} \frac{\theta}{\sin\theta} = 1$ bulunur; tersi alındığında $\lim_{\theta \to 0^+} \frac{\sin\theta}{\theta} = 1$ elde edilir.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Sol limit için çift fonksiyon simetrisini kullanırız: $\frac{\sin(-\theta)}{-\theta} = \frac{-\sin\theta}{-\theta} = \frac{\sin\theta}{\theta}$. Dolayısıyla $\lim_{\theta \to 0^-} \frac{\sin\theta}{\theta} = \lim_{\theta \to 0^+} \frac{\sin\theta}{\theta} = 1$ olur. Sağ ve sol limitler eşit olduğundan $\lim_{\theta \to 0} \frac{\sin\theta}{\theta} = 1$ ispatlanır.`,
      },
      { type: 'heading', text: '2. Türetilen Standart Trigonometrik Limitler' },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Sık Kullanılan Standart Limit Sonuçları',
        body: [
          String.raw`Temel limit olan $\lim_{u \to 0} \frac{\sin u}{u} = 1$ sonucundan aşağıdaki dört kritik formül doğrudan türetilir ($a, b \ne 0$):`,
        ],
        latex: String.raw`\begin{aligned}
\text{(1)}\quad & \lim_{x \to 0} \frac{\tan x}{x} = \lim_{x \to 0} \left(\frac{\sin x}{x} \cdot \frac{1}{\cos x}\right) = 1 \cdot 1 = 1 \\
\text{(2)}\quad & \lim_{x \to 0} \frac{\sin(ax)}{\sin(bx)} = \lim_{x \to 0} \frac{a\cdot \frac{\sin(ax)}{ax}}{b\cdot \frac{\sin(bx)}{bx}} = \frac{a}{b} \\
\text{(3)}\quad & \lim_{x \to 0} \frac{1 - \cos x}{x} = \lim_{x \to 0} \frac{1 - \cos^2 x}{x(1 + \cos x)} = \lim_{x \to 0} \left(\frac{\sin x}{x} \cdot \frac{\sin x}{1 + \cos x}\right) = 1 \cdot \frac{0}{2} = 0 \\
\text{(4)}\quad & \lim_{x \to 0} \frac{1 - \cos x}{x^2} = \lim_{x \to 0} \frac{\sin^2 x}{x^2(1 + \cos x)} = \lim_{x \to 0} \left(\frac{\sin x}{x}\right)^2 \cdot \frac{1}{1 + \cos x} = 1^2 \cdot \frac{1}{2} = \frac{1}{2}
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Radyan Zorunluluğu',
        body: [
          String.raw`$\lim_{x \to 0} \frac{\sin x}{x} = 1$ formülü yalnızca radyan için geçerlidir. Eğer $x$ derece cinsindense $\sin x^\circ = \sin\!\left(\frac{\pi x}{180}\right)$ dönüşümü yapılır ve limit $\frac{\pi}{180}$ çıkar.`,
        ],
      },
      { type: 'heading', text: String.raw`3. Değişken Değiştirme: $x \to a$ ve $x \to \infty$ Durumları` },
      {
        type: 'paragraph',
        text: String.raw`$\frac{\sin u}{u} \to 1$ kalıbı yalnızca "$u \to 0$" olduğunda çalışır. Eğer soru $x \to \frac{\pi}{2}$ ya da $x \to \infty$ diyorsa, önce sıfıra yaklaşan yeni bir $t$ değişkeni tanımlarız:`,
      },
      {
        type: 'list',
        items: [
          String.raw`$x \to a$ (örneğin $a = \frac{\pi}{2}$ veya $a = \pi$) ise $t = x - a$ seçilir; böylece $x \to a \iff t \to 0$ olur ve indirgeme formülleriyle ifade $\sin t$ veya $\cos t$ cinsine çevrilir.`,
          String.raw`$x \to \infty$ ve argüman $\frac{k}{x}$ ise $t = \frac{k}{x}$ seçilir; böylece $x \to \infty \implies t \to 0$ olur ve $x = \frac{k}{t}$ yazılarak standart form ortaya çıkar.`,
          String.raw`Dikkat: $\lim_{x \to \infty} \frac{\sin x}{x}$ ifadesinde argüman $0$'a değil $\infty$'a gider! Bu yüzden sonuç $1$ değil, $-1 \le \sin x \le 1$ sıkıştırmasıyla $0$ olur.`,
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`Sezgisel olarak $x$ çok küçükken (radyan cinsinden) $\sin x \approx x$, $\tan x \approx x$ ve $1 - \cos x \approx \frac{x^2}{2}$ davranışları görülür. Bu küçük açı yaklaşımları, mühendislikte ve fizikte (örneğin basit sarkaç denkleminde) sıklıkla kullanılır; aşağıdaki tablo kesin limit karşılıklarını özetler:`,
      },
      {
        type: 'table',
        caption: 'Standart trigonometrik limitler özet tablosu (radyan cinsinden)',
        headers: ['Limit İfadesi', 'Değer', 'Kritik Koşul'],
        rows: [
          [String.raw`$\lim_{u \to 0} \frac{\sin u}{u}$`, '$1$', String.raw`$u \to 0$ ve radyan`],
          [String.raw`$\lim_{u \to 0} \frac{\tan u}{u}$`, '$1$', String.raw`$u \to 0$ ve radyan`],
          [String.raw`$\lim_{u \to 0} \frac{\sin(au)}{\sin(bu)}$`, String.raw`$\frac{a}{b}$`, String.raw`$b \ne 0$`],
          [String.raw`$\lim_{u \to 0} \frac{1 - \cos u}{u}$`, '$0$', String.raw`$u \to 0$`],
          [String.raw`$\lim_{u \to 0} \frac{1 - \cos u}{u^2}$`, String.raw`$\frac{1}{2}$`, String.raw`$u \to 0$`],
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t3-ex1',
        title: 'Doğrudan Kalıp Uydurma',
        problem: String.raw`$\lim_{x \to 0} \frac{\sin 5x}{\sin 2x}$ ve $\lim_{x \to 0} \frac{\tan 4x}{3x}$ limitlerini hesaplayınız.`,
        steps: [
          String.raw`İlk limit için payı $5x$ ile, paydayı $2x$ ile çarpıp bölelim: $\lim_{x \to 0} \frac{\frac{\sin 5x}{5x} \cdot 5x}{\frac{\sin 2x}{2x} \cdot 2x}$.`,
          String.raw`$x \to 0$ iken $5x \to 0$ ve $2x \to 0$ olduğundan $\frac{\sin 5x}{5x} \to 1$ ve $\frac{\sin 2x}{2x} \to 1$. $x$'ler sadeleşince sonuç $\frac{5}{2}$ olur.`,
          String.raw`İkinci limit için $\frac{\tan 4x}{3x} = \frac{4}{3} \cdot \frac{\tan 4x}{4x}$ şeklinde düzenleyelim.`,
          String.raw`$\lim_{x \to 0} \frac{\tan 4x}{4x} = 1$ olduğundan $\lim_{x \to 0} \frac{\tan 4x}{3x} = \frac{4}{3} \cdot 1 = \frac{4}{3}$.`,
        ],
        finalAnswer: String.raw`$\frac{5}{2}$ ve $\frac{4}{3}$`,
      },
      {
        id: 'ch2-t3-ex2',
        title: String.raw`Yarım Açı ile $\frac{1 - \cos 2x}{x^2}$ Limiti`,
        problem: String.raw`$\lim_{x \to 0} \frac{1 - \cos 2x}{x^2}$ limitini iki farklı yolla (yarım açı özdeşliği ve standart kalıp) hesaplayınız.`,
        steps: [
          String.raw`Yol 1 (Yarım açı özdeşliği): $\cos 2x = 1 - 2\sin^2 x$ olduğundan $1 - \cos 2x = 2\sin^2 x$ yazılır.`,
          String.raw`$\lim_{x \to 0} \frac{2\sin^2 x}{x^2} = 2 \lim_{x \to 0} \left(\frac{\sin x}{x}\right)^2 = 2 \cdot 1^2 = 2$.`,
          String.raw`Yol 2 (Standart kalıp): $\frac{1 - \cos 2x}{x^2} = 4 \cdot \frac{1 - \cos(2x)}{(2x)^2}$.`,
          String.raw`$u = 2x \to 0$ iken $\frac{1 - \cos u}{u^2} \to \frac{1}{2}$ olduğundan sonuç $4 \cdot \frac{1}{2} = 2$ bulunur.`,
        ],
        finalAnswer: String.raw`$2$`,
      },
      {
        id: 'ch2-t3-ex3',
        title: String.raw`$x \to \frac{\pi}{2}$ Noktasında Değişken Değiştirme`,
        problem: String.raw`$\lim_{x \to \pi/2} \frac{\cos x}{x - \frac{\pi}{2}}$ limitini hesaplayınız.`,
        steps: [
          String.raw`$x = \frac{\pi}{2}$ yerine konulduğunda $\frac{\cos(\pi/2)}{0} = \frac{0}{0}$ belirsizliği vardır.`,
          String.raw`$t = x - \frac{\pi}{2}$ dönüşümü yapalım. Bu durumda $x = \frac{\pi}{2} + t$ ve $x \to \frac{\pi}{2} \iff t \to 0$ olur.`,
          String.raw`Trigonometrik indirgeme özdeşliği gereği $\cos\!\left(\frac{\pi}{2} + t\right) = -\sin t$.`,
          String.raw`Limit $\lim_{t \to 0} \frac{-\sin t}{t} = -\lim_{t \to 0} \frac{\sin t}{t} = -1$ biçimine dönüşür.`,
        ],
        finalAnswer: String.raw`$-1$`,
      },
      {
        id: 'ch2-t3-ex4',
        title: String.raw`$x \to \infty$ İken $x\sin(3/x)$ Limiti`,
        problem: String.raw`$\lim_{x \to \infty} x\sin\!\left(\frac{3}{x}\right)$ limitini bulunuz.`,
        steps: [
          String.raw`$x \to \infty$ iken $x$ sınırsız büyür, $\sin(3/x) \to \sin 0 = 0$; yani $\infty \cdot 0$ belirsizliği vardır.`,
          String.raw`$t = \frac{3}{x}$ dönüşümü yapalım. $x \to \infty$ iken $t \to 0^+$ ve $x = \frac{3}{t}$ olur.`,
          String.raw`İfadeyi yerine yazalım: $\lim_{t \to 0^+} \frac{3}{t}\sin t = 3 \lim_{t \to 0^+} \frac{\sin t}{t}$.`,
          String.raw`Temel trigonometrik limit gereği sonuç $3 \cdot 1 = 3$ olur.`,
        ],
        finalAnswer: String.raw`$3$`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t3-q1',
        difficulty: 'Temel',
        prompt: String.raw`$\lim_{x \to 0} \frac{\sin^2(3x)}{x^2}$ limitini hesaplayınız.`,
        hint: String.raw`İfadeyi $\left(3 \cdot \frac{\sin 3x}{3x}\right)^2$ olarak yeniden yazın.`,
        answer: String.raw`$9$`,
        steps: [
          String.raw`$\frac{\sin^2(3x)}{x^2} = \left(\frac{\sin 3x}{x}\right)^2 = \left(3 \cdot \frac{\sin 3x}{3x}\right)^2$.`,
          String.raw`$x \to 0$ iken $3x \to 0$ olduğundan $\frac{\sin 3x}{3x} \to 1$.`,
          String.raw`Kuvvet kuralıyla sonuç $(3 \cdot 1)^2 = 9$ bulunur.`,
        ],
      },
      {
        id: 'ch2-t3-q2',
        difficulty: 'Orta',
        prompt: String.raw`$\lim_{x \to 0} \frac{1 - \cos 4x}{x\sin 2x}$ limitini hesaplayınız.`,
        hint: String.raw`Payda $1 - \cos 4x = 2\sin^2(2x)$ yarım açı özdeşliğini kullanın.`,
        answer: String.raw`$4$`,
        steps: [
          String.raw`Yarım açı özdeşliği: $1 - \cos 4x = 2\sin^2(2x)$.`,
          String.raw`İfadeye yerleştirelim: $\frac{2\sin^2(2x)}{x\sin 2x} = \frac{2\sin 2x}{x}$ ($x$ sıfırın yakınında $\sin 2x \ne 0$).`,
          String.raw`Düzenleyelim: $4 \cdot \frac{\sin 2x}{2x}$. Limit alındığında $4 \cdot 1 = 4$ elde edilir.`,
        ],
      },
      {
        id: 'ch2-t3-q3',
        difficulty: 'İleri',
        prompt: String.raw`$\lim_{x \to \pi/2} \frac{1 - \sin x}{\left(\frac{\pi}{2} - x\right)^2}$ limitini hesaplayınız.`,
        hint: String.raw`$t = \frac{\pi}{2} - x$ dönüşümü yapın ve $\sin\!\left(\frac{\pi}{2} - t\right) = \cos t$ özdeşliğini uygulayın.`,
        answer: String.raw`$\frac{1}{2}$`,
        steps: [
          String.raw`$t = \frac{\pi}{2} - x$ seçersek $x = \frac{\pi}{2} - t$ ve $x \to \frac{\pi}{2} \iff t \to 0$ olur.`,
          String.raw`Tümler açı özdeşliğinden $\sin x = \sin\!\left(\frac{\pi}{2} - t\right) = \cos t$.`,
          String.raw`Limit $\lim_{t \to 0} \frac{1 - \cos t}{t^2}$ halini alır.`,
          String.raw`Standart $\frac{1 - \cos t}{t^2} \to \frac{1}{2}$ sonucuyla cevap $\frac{1}{2}$ bulunur.`,
        ],
      },
    ],
  },
  {
    id: 'ch2-t4',
    chapterId: 'ch2',
    number: '2.4',
    title: 'Süreklilik ve Süreksizlik Türleri',
    shortSummary: 'Noktada ve aralıkta süreklilik, kaldırılabilir/sıçrama/sonsuz süreksizlik ve bileşke sürekliliği.',
    pdfPages: 'Kitap s. 100–104',
    blocks: [
      { type: 'heading', text: '1. Bir Noktada Süreklilik: Üç Şartlı Kontrol Listesi' },
      {
        type: 'paragraph',
        text: String.raw`Sezgisel olarak bir fonksiyonun sürekli olması, grafiğinin o noktada kopmadan ve delik açmadan kalemi kaldırmadan çizilebilmesi demektir. Matematiksel tanım bu sezgiyi üç ayrı şartın aynı anda sağlanmasıyla ifade eder; bu üç şarttan herhangi biri bozulursa fonksiyon o noktada süreksizdir.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: String.raw`$x = a$ Noktasında Süreklilik`,
        body: [
          String.raw`$f$ fonksiyonu $x = a$ noktasını içeren bir açık aralıkta tanımlı olsun. $\lim_{x \to a} f(x) = f(a)$ eşitliği sağlanıyorsa $f$ fonksiyonu $x = a$ noktasında süreklidir. Uygulamada şu üç madde sırayla kontrol edilir:`,
          String.raw`1. $f(a)$ tanımlı olmalıdır ($a$ tanım kümesindedir).`,
          String.raw`2. $\lim_{x \to a} f(x)$ sonlu olarak var olmalıdır ($\lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = L \in \mathbb{R}$).`,
          String.raw`3. Limit değeri fonksiyonun o noktadaki değerine eşit olmalıdır ($L = f(a)$).`,
        ],
        latex: String.raw`\lim_{x \to a} f(x) = f(a)`,
      },
      {
        type: 'paragraph',
        text: String.raw`Kapalı bir $[a, b]$ aralığında süreklilikten söz ettiğimizde: $f$'nin $(a, b)$ açık aralığının her noktasında sürekli olması, sol uçta sağdan sürekli ($\lim_{x \to a^+} f(x) = f(a)$) ve sağ uçta soldan sürekli ($\lim_{x \to b^-} f(x) = f(b)$) olması gerekir.`,
      },
      { type: 'heading', text: '2. Dört Süreksizlik Türü' },
      {
        type: 'diagram',
        diagramId: 'discontinuity-types',
        caption: String.raw`Süreksizliklerin grafik üzerindeki tipik görünümleri: kaldırılabilir delik, sıçrama ve sonsuz (dikey asimptot) süreksizliği.`,
      },
      {
        type: 'table',
        caption: 'Süreksizlik türlerinin analitik sınıflandırması',
        headers: ['Süreksizlik Türü', 'Analitik Kriter', 'Tipik Örnek'],
        rows: [
          [
            'Kaldırılabilir',
            String.raw`$\lim_{x \to a} f(x) = L \in \mathbb{R}$ vardır; ancak $f(a)$ tanımsızdır veya $f(a) \ne L$.`,
            String.raw`$f(x) = \frac{x^2 - 4}{x - 2}$, $x = 2$'de`,
          ],
          [
            'Sıçrama (Birinci Tür)',
            String.raw`Sağ ve sol limitler sonlu olarak vardır, ancak $L^- \ne L^+$.`,
            String.raw`$f(x) = [\![x]\!]$ veya $\operatorname{sgn}(x)$`,
          ],
          [
            'Sonsuz',
            String.raw`Sağ veya sol limitlerden en az biri $+\infty$ ya da $-\infty$'dur.`,
            String.raw`$f(x) = \frac{1}{x - 1}$, $x = 1$'de`,
          ],
          [
            'Esas (Salınımlı)',
            String.raw`Tek taraflı limitlerden en az biri ne sonlu bir sayıdır ne de $\pm\infty$'dur.`,
            String.raw`$f(x) = \sin\!\left(\frac{1}{x}\right)$, $x = 0$'da`,
          ],
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Kaldırılabilir Süreksizliğin Onarılması',
        body: [
          String.raw`Kaldırılabilir süreksizliğe bu adın verilmesinin nedeni, fonksiyonun yalnızca $x = a$ noktasındaki değerini $f(a) = L$ olarak yeniden tanımlayarak sürekliliğin kurtarılabilmesidir. Sıçrama ve sonsuz süreksizlikleri ise tek bir noktayı değiştirerek giderilemez.`,
        ],
      },
      {
        type: 'formula',
        latex: String.raw`\tilde{f}(x) = \begin{cases} f(x), & x \ne a \\ \lim_{t \to a} f(t), & x = a \end{cases}`,
        caption: String.raw`Kaldırılabilir süreksizlik gösteren $f$'nin $x = a$ noktasında sürekli uzantısı $\tilde{f}$.`,
      },
      {
        type: 'heading',
        text: '3. Parçalı Fonksiyonlarda Parametre Bulma Yöntemi',
      },
      {
        type: 'paragraph',
        text: String.raw`Sınavlarda en sık sorulan süreklilik sorusu, parçalı bir fonksiyonu birleşme noktalarında sürekli yapan bilinmeyen sabitleri ($a, b, k, m$) bulmaktır. Sistematik üç adım hatayı önler:`,
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`Her parçanın kendi açık aralığında sürekli olup olmadığını (payda sıfırı, kök içi negatiflik) denetleyin.`,
          String.raw`Her birleşme noktası $x = c$ için $\lim_{x \to c^-} f(x) = f(c) = \lim_{x \to c^+} f(x)$ denklemini kurun.`,
          String.raw`Elde edilen doğrusal denklem sistemini çözün ve bulunan parametreleri yerine koyarak hem limit hem değer eşitliğini doğrulayın.`,
        ],
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Temel Fonksiyonların Süreklilik Kümeleri',
        body: [
          String.raw`Polinomlar, $\sin x$, $\cos x$ ve $a^x$ ($a > 0$) tüm $\mathbb{R}$'de süreklidir. Rasyonel fonksiyonlar, $\tan x$, $\cot x$, $\ln x$ ve $\sqrt[n]{x}$ kendi tanım kümelerinin her noktasında süreklidir.`,
        ],
      },
      { type: 'heading', text: '4. Sürekli Fonksiyonlarla İşlemler ve Bileşke Sürekliliği' },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Süreklilik Cebiri ve Bileşke Teoremi',
        body: [
          String.raw`$f$ ve $g$ fonksiyonları $x = a$ noktasında sürekli ise $f \pm g$, $c\,f$, $f \cdot g$ ve $g(a) \ne 0$ olmak üzere $\frac{f}{g}$ fonksiyonları da $x = a$'da süreklidir.`,
          String.raw`Bileşke sürekliliği: $\lim_{x \to a} g(x) = L$ ve $f$ fonksiyonu $L$ noktasında sürekli ise limit işareti dış fonksiyonun içine girebilir. Ayrıca $g$, $a$'da ve $f$, $g(a)$'da sürekli ise $f \circ g$ bileşkesi $a$'da süreklidir.`,
        ],
        latex: String.raw`\lim_{x \to a} f\bigl(g(x)\bigr) = f\!\left(\lim_{x \to a} g(x)\right) = f(L)`,
      },
      {
        type: 'paragraph',
        text: String.raw`Polinomlar, rasyonel fonksiyonlar (paydanın sıfır olmadığı yerlerde), $\sin x$, $\cos x$, $e^x$ ve $\ln x$ ($x > 0$) kendi tanım kümelerinin her noktasında süreklidir. Bileşke teoremi sayesinde, örneğin $\lim_{x \to 0} \cos\!\left(\frac{\sin x}{x}\right) = \cos\!\left(\lim_{x \to 0} \frac{\sin x}{x}\right) = \cos(1)$ doğrudan yazılabilir.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Tanım Kümesi Dışında Süreksizlik Tartışması',
        body: [
          String.raw`Mustafa Balcı ve klasik analiz derslerinde $\frac{1}{x - 1}$ gibi bir ifadenin $x = 1$'de süreksiz olduğu söylenir (sonsuz süreksizlik). Ancak dikkat edilmelidir ki $f(x) = \sqrt{x}$ fonksiyonu $x = -2$'de süreksiz değil, yalnızca o noktada tanımsızdır; sürekliliği tanım kümesi olan $[0, \infty)$ üzerinde incelenir ve her noktasında süreklidir.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t4-ex1',
        title: 'Kaldırılabilir Süreksizliği Onarmak',
        problem: String.raw`$g(x) = \begin{cases} \frac{x^2 - 4}{x - 2}, & x \ne 2 \\ m, & x = 2 \end{cases}$ fonksiyonunun her yerde sürekli olması için $m$ kaç olmalıdır?`,
        steps: [
          String.raw`$x \ne 2$ için $g(x)$ bir rasyonel fonksiyondur ve paydası sıfır olmadığından $\mathbb{R} \setminus \{2\}$ üzerinde süreklidir.`,
          String.raw`$x = 2$ noktasında süreklilik için $\lim_{x \to 2} g(x) = g(2)$ şartını arayalım.`,
          String.raw`$\lim_{x \to 2} \frac{x^2 - 4}{x - 2} = \lim_{x \to 2} \frac{(x - 2)(x + 2)}{x - 2} = \lim_{x \to 2} (x + 2) = 4$.`,
          String.raw`Fonksiyonun $x = 2$'deki değeri $g(2) = m$ olduğuna göre $m = 4$ seçilmelidir.`,
        ],
        finalAnswer: String.raw`$m = 4$`,
      },
      {
        id: 'ch2-t4-ex2',
        title: 'Rasyonel Fonksiyonlarda Süreksizlik Türlerini Ayırt Etmek',
        problem: String.raw`$f(x) = \frac{x + 1}{x^2 - 3x + 2}$ ve $h(x) = \frac{x^3 - 1}{x^2 - 1}$ fonksiyonlarının süreksiz olduğu noktaları ve süreksizlik türlerini belirleyiniz.`,
        steps: [
          String.raw`$f(x)$ için paydayı çarpanlarına ayıralım: $x^2 - 3x + 2 = (x - 1)(x - 2)$. Payda $x = 1$ ve $x = 2$'de sıfır olur.`,
          String.raw`Pay ($x + 1$) bu noktalarda sıfır olmadığından ($2 \ne 0$ ve $3 \ne 0$), $x = 1$ ve $x = 2$'de tek taraflı limitler $\pm\infty$'a gider. Her ikisi de sonsuz süreksizliktir.`,
          String.raw`$h(x)$ için pay ve paydayı çarpanlarına ayıralım: $h(x) = \frac{(x - 1)(x^2 + x + 1)}{(x - 1)(x + 1)}$. Payda $x = 1$ ve $x = -1$'de sıfırdır.`,
          String.raw`$x = 1$'de $(x - 1)$ çarpanı sadeleşir: $\lim_{x \to 1} h(x) = \frac{1 + 1 + 1}{1 + 1} = \frac{3}{2}$ sonlu limiti vardır, fakat $h(1)$ tanımsızdır; yani $x = 1$ kaldırılabilir süreksizliktir.`,
          String.raw`$x = -1$'de payda sıfır olurken pay $1 - 1 + 1 = 1 \ne 0$'dır; bu nedenle $x = -1$ sonsuz süreksizliktir.`,
        ],
        finalAnswer: String.raw`$f$: $x = 1, 2$ (sonsuz). $h$: $x = 1$ (kaldırılabilir), $x = -1$ (sonsuz).`,
      },
      {
        id: 'ch2-t4-ex3',
        title: 'İki Parametreli Süreklilik Sistemi',
        problem: String.raw`$f(x) = \begin{cases} 2\cos x, & x < 0 \\ a\cos x + b, & 0 \le x \le \pi \\ -\sin x, & x > \pi \end{cases}$ fonksiyonunun $\mathbb{R}$ üzerinde sürekli olması için $a$ ve $b$ değerlerini bulunuz.`,
        steps: [
          String.raw`Her parça kendi aralığında temel sürekli fonksiyonların toplamıdır; yalnızca birleşme noktaları $x = 0$ ve $x = \pi$ incelenmelidir.`,
          String.raw`$x = 0$ noktasında süreklilik: $\lim_{x \to 0^-} 2\cos x = f(0) = \lim_{x \to 0^+} (a\cos x + b)$. Buradan $2(1) = a(1) + b \implies a + b = 2$.`,
          String.raw`$x = \pi$ noktasında süreklilik: $\lim_{x \to \pi^-} (a\cos x + b) = f(\pi) = \lim_{x \to \pi^+} (-\sin x)$. Buradan $a(-1) + b = -\sin\pi = 0 \implies -a + b = 0$.`,
          String.raw`İki denklemi taraf tarafa toplayalım: $(a + b) + (-a + b) = 2 + 0 \implies 2b = 2 \implies b = 1$.`,
          String.raw`$b = 1$ değerini $a + b = 2$ denkleminde yerine yazarsak $a = 1$ elde edilir.`,
        ],
        finalAnswer: String.raw`$a = 1,\ b = 1$`,
      },
      {
        id: 'ch2-t4-ex4',
        title: String.raw`Salınımlı Çarpım ve Esas Süreksizlik Karşılaştırması`,
        problem: String.raw`$f(x) = \begin{cases} x\sin\!\left(\frac{1}{2x}\right), & x \ne 0 \\ 0, & x = 0 \end{cases}$ ve $k(x) = \begin{cases} \sin\!\left(\frac{1}{x}\right), & x \ne 0 \\ 0, & x = 0 \end{cases}$ fonksiyonlarının $x = 0$'daki sürekliliğini inceleyiniz.`,
        steps: [
          String.raw`$f(x)$ için $x \ne 0$ iken $\left|\sin\!\left(\frac{1}{2x}\right)\right| \le 1$ olduğundan $-|x| \le x\sin\!\left(\frac{1}{2x}\right) \le |x|$.`,
          String.raw`$\lim_{x \to 0} (-|x|) = \lim_{x \to 0} |x| = 0$ olduğundan Sıkıştırma Teoremi gereği $\lim_{x \to 0} f(x) = 0 = f(0)$ olur; $f$ fonksiyonu $x = 0$'da süreklidir.`,
          String.raw`$k(x)$ için iki farklı sıfıra yaklaşan dizi seçelim: $x_n = \frac{1}{2n\pi} \to 0$ iken $k(x_n) = \sin(2n\pi) = 0$.`,
          String.raw`Oysa $y_n = \frac{1}{\frac{\pi}{2} + 2n\pi} \to 0$ iken $k(y_n) = \sin\!\left(\frac{\pi}{2} + 2n\pi\right) = 1$.`,
          String.raw`Değerler $-1$ ile $1$ arasında sonsuz kez salındığı için $\lim_{x \to 0} k(x)$ mevcut değildir; $k$ fonksiyonunun $x = 0$'da esas (salınımlı) süreksizliği vardır.`,
        ],
        finalAnswer: String.raw`$f$, $x = 0$'da süreklidir; $k$'nın $x = 0$'da esas süreksizliği vardır.`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t4-q1',
        difficulty: 'Temel',
        prompt: String.raw`$f(x) = \begin{cases} x^2 - 1, & x < 3 \\ 2ax, & x \ge 3 \end{cases}$ fonksiyonunun her yerde sürekli olması için $a$ kaç olmalıdır?`,
        hint: String.raw`$x = 3$ noktasında sol ve sağ limitleri birbirine eşitleyin.`,
        answer: String.raw`$a = \frac{4}{3}$`,
        steps: [
          String.raw`Sol limit: $\lim_{x \to 3^-} (x^2 - 1) = 9 - 1 = 8$.`,
          String.raw`Sağ limit ve fonksiyon değeri: $f(3) = \lim_{x \to 3^+} (2ax) = 6a$.`,
          String.raw`Süreklilik şartı: $6a = 8 \implies a = \frac{8}{6} = \frac{4}{3}$.`,
        ],
      },
      {
        id: 'ch2-t4-q2',
        difficulty: 'Orta',
        prompt: String.raw`$f(x) = \frac{x^2 - x - 6}{x^2 - 9}$ fonksiyonunun süreksiz olduğu noktaları bulup türlerini sınıflandırınız.`,
        hint: String.raw`Pay ve paydayı çarpanlarına ayırarak hangi çarpanın sadeleştiğini görün.`,
        answer: String.raw`$x = 3$'te kaldırılabilir, $x = -3$'te sonsuz süreksizlik`,
        steps: [
          String.raw`Çarpanlara ayırma: $f(x) = \frac{(x - 3)(x + 2)}{(x - 3)(x + 3)}$. Payda $x = 3$ ve $x = -3$'te sıfırdır.`,
          String.raw`$x = 3$'te $(x - 3)$ sadeleşir: $\lim_{x \to 3} f(x) = \frac{3 + 2}{3 + 3} = \frac{5}{6}$ sonlu limiti vardır; dolayısıyla kaldırılabilir süreksizlik.`,
          String.raw`$x = -3$'te payda sıfır, pay ise $-3 + 2 = -1 \ne 0$ olur; dolayısıyla sonsuz süreksizlik.`,
        ],
      },
      {
        id: 'ch2-t4-q3',
        difficulty: 'Orta',
        prompt: String.raw`$f(x) = \begin{cases} 3x + 1, & x < 1 \\ ax + b, & 1 \le x \le 2 \\ x^2 + 5, & x > 2 \end{cases}$ fonksiyonunun $\mathbb{R}$'de sürekli olması için $a$ ve $b$ değerlerini bulunuz.`,
        hint: String.raw`$x = 1$ ve $x = 2$ noktalarında iki doğrusal denklem kurun.`,
        answer: String.raw`$a = 5,\ b = -1$`,
        steps: [
          String.raw`$x = 1$ için: $3(1) + 1 = a(1) + b \implies a + b = 4$.`,
          String.raw`$x = 2$ için: $a(2) + b = 2^2 + 5 \implies 2a + b = 9$.`,
          String.raw`İkinci denklemden birinciyi çıkaralım: $a = 5$.`,
          String.raw`$a + b = 4$ denkleminden $b = 4 - 5 = -1$ bulunur.`,
        ],
      },
      {
        id: 'ch2-t4-q4',
        difficulty: 'İleri',
        prompt: String.raw`$f(x) = [\![x^2 - 2x]\!]$ fonksiyonu $x = 1$ noktasında sürekli midir? Gerekçesiyle açıklayınız.`,
        hint: String.raw`Tam kareye tamamlayın: $x^2 - 2x = (x - 1)^2 - 1$.`,
        answer: String.raw`Evet, $x = 1$'de süreklidir.`,
        steps: [
          String.raw`Önce değeri bulalım: $f(1) = [\![1 - 2]\!] = [\![-1]\!] = -1$.`,
          String.raw`Tam kareye tamamlayalım: $x^2 - 2x = (x - 1)^2 - 1$.`,
          String.raw`$x \in (0, 2)$ ve $x \ne 1$ iken $0 < (x - 1)^2 < 1$ olduğundan $-1 < (x - 1)^2 - 1 < 0$ elde edilir.`,
          String.raw`Bu aralıktaki her $x$ (hem soldan hem sağdan!) için $[\![x^2 - 2x]\!] = -1$ olur. Dolayısıyla $\lim_{x \to 1} f(x) = -1 = f(1)$ ve $f$ süreklidir.`,
        ],
      },
    ],
  },
  {
    id: 'ch2-t5',
    chapterId: 'ch2',
    number: '2.5',
    title: 'Kapalı Aralıkta Sürekli Fonksiyonların Özellikleri',
    shortSummary: 'Weierstrass uç değer, Bolzano ve Ara Değer teoremleri ile kök varlığı ispatları.',
    pdfPages: 'Kitap s. 105–107',
    blocks: [
      { type: 'heading', text: '1. Ara Değer ve Bolzano Teoremleri' },
      {
        type: 'paragraph',
        text: String.raw`Kapalı ve sınırlı bir $[a, b]$ aralığında sürekli olan fonksiyonlar, sezgisel olarak "hiçbir ara değeri atlamadan" ve "uçsuz bucaksız kaçmadan" hareket ederler. Bu bölümün üç büyük teoremi, bir denklemin kökünü tam olarak bulamasak bile onun belirli bir aralıkta kesinlikle var olduğunu kanıtlamamızı sağlar.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Ara Değer Teoremi (Teorem 2.6)',
        body: [
          String.raw`$f$ fonksiyonu $[a, b]$ kapalı aralığında sürekli olsun. $p$ sayısı $f(a)$ ile $f(b)$ arasında herhangi bir reel sayı ise, $[a, b]$ aralığında $f(c) = p$ eşitliğini sağlayan en az bir $c$ sayısı vardır.`,
          String.raw`Not: Teorem yalnızca "en az bir" $c$ olduğunu söyler; birden fazla $c$ noktası da bulunabilir.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Bolzano Teoremi (Teorem 2.7)',
        body: [
          String.raw`Ara Değer Teoreminde $p = 0$ alındığında elde edilen özel durumdur: $f$ fonksiyonu $[a, b]$ aralığında sürekli olsun. $f(a)$ ile $f(b)$ zıt işaretli ise (yani $f(a) \cdot f(b) < 0$), açık $(a, b)$ aralığında $f(c) = 0$ olacak şekilde en az bir $c$ kökü vardır.`,
        ],
        latex: String.raw`f \in C([a, b]) \ \text{ve}\ f(a)\cdot f(b) < 0 \implies \exists c \in (a, b):\ f(c) = 0`,
      },
      {
        type: 'diagram',
        diagramId: 'bolzano-ivt',
        caption: String.raw`Kapalı aralıkta sürekli bir eğri $f(a)$'dan $f(b)$'ye geçerken aradaki $p$ seviyesini (ve $p = 0$ olduğunda $x$-eksenini) en az bir kez keser.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Süreklilik Şartı Neden Vazgeçilmezdir?',
        body: [
          String.raw`$f(x) = \frac{1}{x}$ fonksiyonu $[-1, 1]$ aralığında $f(-1) = -1 < 0$ ve $f(1) = 1 > 0$ olmasına rağmen hiçbir $x$ için $f(x) = 0$ olmaz. Bu durum Bolzano Teoremiyle çelişmez; çünkü $f$, $x = 0$ noktasında süreksizdir.`,
        ],
      },
      { type: 'heading', text: '2. Weierstrass Uç Değer Teoremi (Sınırlılık ve Ekstremum)' },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Weierstrass Sınırlılık ve Uç Değer Teoremi (Teorem 2.8–2.9)',
        body: [
          String.raw`Kapalı ve sınırlı $[a, b]$ aralığında sürekli olan bir $f: [a, b] \to \mathbb{R}$ fonksiyonu sınırlıdır ve bu aralıkta hem mutlak (en büyük) maksimumuna $M = f(p)$ hem de mutlak (en küçük) minimumuna $m = f(r)$ mutlaka ulaşır.`,
          String.raw`Bir mutlak ekstremum ya uç noktalarda ($a$ veya $b$) ya da $(a, b)$ içindeki yerel ekstremum noktalarında ($c_1, \dots, c_n$) alınır; bu nedenle $f(a), f(c_1), \dots, f(c_n), f(b)$ değerlerinin en büyüğü mutlak maksimum, en küçüğü mutlak minimumdur.`,
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`Hem "kapalı" hem "sınırlı" hem de "sürekli" koşulları zorunludur. Örneğin $f(x) = \frac{1}{x}$ fonksiyonu $(0, 1)$ açık aralığında sürekli olmasına rağmen sınırsızdır ve maksimum değerine ulaşamaz. Benzer biçimde $f(x) = x$ fonksiyonu $(0, 1)$ açık aralığında sınırlıdır; ancak uç noktalar $0$ ve $1$ aralığa dahil olmadığından ne mutlak minimumunu ne de mutlak maksimumunu $(0, 1)$ içinde alabilir.`,
      },
      { type: 'heading', text: '3. Kök Varlığı ve Tek Dereceli Polinomlar' },
      {
        type: 'paragraph',
        text: String.raw`Bolzano Teoremi, denklem çözmenin mümkün olmadığı polinom ve aşkın (transandantal) denklemlerde kök sayısını ve yerini saptamak için temel araçtır. Ayrıca şu klasik teoremin ispatı da doğrudan Bolzano'ya dayanır:`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Tek Dereceli Polinomların Reel Kökü',
        body: [
          String.raw`Reel katsayılı ve tek dereceli her $P(x) = a_n x^n + \dots + a_0$ ($a_n \ne 0$, $n$ tek) polinomunun en az bir reel kökü vardır.`,
          String.raw`İspat fikri: $a_n > 0$ kabul edelim (aksi halde $-P(x)$ alınır). $n$ tek olduğundan $\lim_{x \to +\infty} P(x) = +\infty$ ve $\lim_{x \to -\infty} P(x) = -\infty$ olur. Dolayısıyla $P(a) < 0$ olacak yeterince küçük bir $a$ ve $P(b) > 0$ olacak yeterince büyük bir $b$ vardır. Polinom $[a, b]$'de sürekli olduğundan Bolzano Teoremi en az bir $c \in (a, b)$ kökü garantiler.`,
        ],
      },
      {
        type: 'table',
        caption: 'Kapalı aralıkta süreklilik teoremlerinin karşılaştırması',
        headers: ['Teorem', 'Hipotez', 'Garanti Ettiği Sonuç', 'Hipotez Bozulursa'],
        rows: [
          [
            'Weierstrass Uç Değer',
            String.raw`$f \in C([a, b])$`,
            String.raw`Mutlak min ve mutlak maks $[a, b]$'de alınır`,
            String.raw`$f(x) = 1/x$, $(0,1)$'de sınırsız`,
          ],
          [
            'Ara Değer (ADT)',
            String.raw`$f \in C([a, b])$, $p$ arada`,
            String.raw`$\exists c \in [a, b]$: $f(c) = p$`,
            String.raw`Sıçrama varsa $p$ değeri atlanabilir`,
          ],
          [
            'Bolzano',
            String.raw`$f \in C([a, b])$, $f(a)f(b) < 0$`,
            String.raw`$\exists c \in (a, b)$: $f(c) = 0$`,
            String.raw`$f(x) = 1/x$, $[-1, 1]$'de kök yok`,
          ],
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`Uygulama notu: Sayısal analizde ikiye bölme (bisection) yöntemi doğrudan Bolzano Teoremine dayanır. $[a, b]$ aralığının orta noktası $m = \frac{a+b}{2}$ test edilip işaret değişiminin korunduğu yarı aralık seçilerek kök istenen hassasiyete kadar daraltılır.`,
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t5-ex1',
        title: 'Kübik Denklemin Kök Varlığını Kanıtlamak',
        problem: String.raw`$x^3 + x^2 - 1 = 0$ denkleminin $(0, 1)$ açık aralığında en az bir kökü olduğunu gösteriniz.`,
        steps: [
          String.raw`$f(x) = x^3 + x^2 - 1$ fonksiyonunu tanımlayalım.`,
          String.raw`$f$ bir polinom olduğundan tüm reel sayılarda, dolayısıyla $[0, 1]$ kapalı aralığında süreklidir.`,
          String.raw`Uç noktalardaki işaretleri hesaplayalım: $f(0) = 0 + 0 - 1 = -1 < 0$ ve $f(1) = 1 + 1 - 1 = 1 > 0$.`,
          String.raw`$f(0) \cdot f(1) = (-1)(1) = -1 < 0$ (zıt işaretli) olduğundan Bolzano Teoremi gereği $(0, 1)$ aralığında $f(c) = 0$ eşitliğini sağlayan en az bir $c$ sayısı vardır.`,
        ],
        finalAnswer: String.raw`$(0, 1)$ aralığında en az bir reel kök vardır.`,
      },
      {
        id: 'ch2-t5-ex2',
        title: 'İşaret Değişimleriyle Üç Ayrı Kök Bulmak',
        problem: String.raw`$x^3 - 4x + 1 = 0$ denkleminin en az üç farklı reel kökü olduğunu gösteriniz.`,
        steps: [
          String.raw`$f(x) = x^3 - 4x + 1$ polinomu tüm $\mathbb{R}$'de süreklidir.`,
          String.raw`Tam sayı noktalarında değerleri hesaplayalım: $f(-3) = -27 + 12 + 1 = -14 < 0$, $f(-2) = -8 + 8 + 1 = 1 > 0$.`,
          String.raw`Devam edelim: $f(0) = 1 > 0$, $f(1) = 1 - 4 + 1 = -2 < 0$, $f(2) = 8 - 8 + 1 = 1 > 0$.`,
          String.raw`Bolzano Teoremini üç ayrı aralığa uygularız: $(-3, -2)$'de (negatiften pozitife), $(0, 1)$'de (pozitiften negatife) ve $(1, 2)$'de (negatiften pozitife) en az birer kök vardır.`,
          String.raw`Bu üç aralık ayrık olduğu için denklemin en az üç (üçüncü dereceden olduğundan tam olarak üç) farklı reel kökü vardır.`,
        ],
        finalAnswer: String.raw`$(-3, -2)$, $(0, 1)$ ve $(1, 2)$ aralıklarında birer olmak üzere 3 farklı reel kök vardır.`,
      },
      {
        id: 'ch2-t5-ex3',
        title: 'Kapalı Aralıkta Mutlak Ekstremum Değerleri',
        problem: String.raw`$f(x) = \begin{cases} -x, & -3 \le x < -1 \\ x + 2, & -1 \le x < 0 \\ 2(x - 1)^2, & 0 \le x \le 3 \end{cases}$ fonksiyonunun $[-3, 3]$ aralığındaki mutlak minimum ve maksimumunu bulunuz.`,
        steps: [
          String.raw`Önce $[-3, 3]$ aralığında sürekliliği kontrol edelim: $x = -1$'de sol limit $-(-1) = 1$ ve $f(-1) = -1 + 2 = 1$; $x = 0$'da sol limit $0 + 2 = 2$ ve $f(0) = 2(0 - 1)^2 = 2$. Fonksiyon $[-3, 3]$'te süreklidir.`,
          String.raw`Weierstrass Teoremi gereği mutlak ekstremumlar mevcuttur. Uç noktalar ve kırılma/dönüş noktalarındaki değerleri hesaplayalım.`,
          String.raw`Uç noktalar: $f(-3) = 3$, $f(3) = 2(3 - 1)^2 = 8$.`,
          String.raw`İç aday noktalar: $f(-1) = 1$ (kırılma), $f(0) = 2$ (kırılma) ve $f(1) = 0$ (parabol tepe noktası; $[0, 3]$ aralığında $2(x-1)^2 \ge 0$).`,
          String.raw`Aday değerler $\{3, 1, 2, 0, 8\}$ içinden en küçüğü $0$ ($x = 1$'de) ve en büyüğü $8$ ($x = 3$'te) olarak bulunur.`,
        ],
        finalAnswer: String.raw`Mutlak minimum $f(1) = 0$, mutlak maksimum $f(3) = 8$.`,
      },
      {
        id: 'ch2-t5-ex4',
        title: 'Sabit Nokta Teoremi İspatı',
        problem: String.raw`$f: [0, 1] \to [0, 1]$ sürekli bir fonksiyon ise $[0, 1]$ aralığında $f(c) = c$ olacak şekilde en az bir $c$ sabit noktası bulunduğunu ispatlayınız.`,
        steps: [
          String.raw`$g(x) = f(x) - x$ yardımcı fonksiyonunu tanımlayalım. $f(x)$ ve $x$ sürekli olduğundan $g(x)$ de $[0, 1]$ aralığında süreklidir.`,
          String.raw`$f$'nin değer kümesi $[0, 1]$ içinde olduğundan her $x \in [0, 1]$ için $0 \le f(x) \le 1$ eşitsizliği sağlanır.`,
          String.raw`Uç noktalarda $g$'yi inceleyelim: $g(0) = f(0) - 0 = f(0) \ge 0$ ve $g(1) = f(1) - 1 \le 0$.`,
          String.raw`Eğer $g(0) = 0$ ise $c = 0$, eğer $g(1) = 0$ ise $c = 1$ sabit noktadır.`,
          String.raw`Aksi halde $g(0) > 0$ ve $g(1) < 0$ olur; Bolzano Teoremi gereği $(0, 1)$ içinde $g(c) = 0$, yani $f(c) = c$ sağlayan en az bir $c$ noktası vardır.`,
        ],
        finalAnswer: String.raw`En az bir $c \in [0, 1]$ için $f(c) = c$ (ispatlandı).`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t5-q1',
        difficulty: 'Temel',
        prompt: String.raw`$x^5 + x - 3 = 0$ denkleminin $(1, 2)$ aralığında en az bir reel kökü olduğunu Bolzano Teoremiyle gösteriniz.`,
        hint: String.raw`$f(1)$ ve $f(2)$ işaretlerini karşılaştırın.`,
        answer: String.raw`$f(1) = -1 < 0$ ve $f(2) = 31 > 0$ olduğundan $(1, 2)$'de kök vardır.`,
        steps: [
          String.raw`$f(x) = x^5 + x - 3$ bir polinom olduğundan $[1, 2]$ kapalı aralığında süreklidir.`,
          String.raw`$f(1) = 1 + 1 - 3 = -1 < 0$.`,
          String.raw`$f(2) = 32 + 2 - 3 = 31 > 0$.`,
          String.raw`Zıt işaretlilik ve süreklilik gereği Bolzano Teoremi $(1, 2)$ içinde en az bir reel kök garantiler.`,
        ],
      },
      {
        id: 'ch2-t5-q2',
        difficulty: 'Orta',
        prompt: String.raw`$f(x) = x^2 - 4x + 5$ fonksiyonunun $[-1, 3]$ kapalı aralığındaki mutlak minimum ve mutlak maksimum değerlerini bulunuz.`,
        hint: String.raw`İfadeyi tam kare biçiminde $(x - 2)^2 + 1$ olarak yazıp uç noktalarla karşılaştırın.`,
        answer: String.raw`Mutlak min $f(2) = 1$, mutlak maks $f(-1) = 10$`,
        steps: [
          String.raw`$f(x) = (x - 2)^2 + 1$ polinomu $[-1, 3]$'te süreklidir.`,
          String.raw`Tepe noktası $x = 2$ aralığın içindedir ve $f(2) = 1$ yerel (ve mutlak) minimum adayıdır.`,
          String.raw`Uç noktalar: $f(-1) = (-3)^2 + 1 = 10$ ve $f(3) = 1^2 + 1 = 2$.`,
          String.raw`$\{1, 2, 10\}$ kümesinden mutlak minimum $1$ ($x = 2$'de), mutlak maksimum $10$ ($x = -1$'de) bulunur.`,
        ],
      },
      {
        id: 'ch2-t5-q3',
        difficulty: 'İleri',
        prompt: String.raw`$x = \cos x$ denkleminin $\left(0, \frac{\pi}{2}\right)$ aralığında en az bir reel kökü olduğunu gösteriniz.`,
        hint: String.raw`$g(x) = x - \cos x$ tanımlayarak Bolzano Teoremini uygulayın.`,
        answer: String.raw`$g(0) = -1 < 0$ ve $g(\pi/2) = \pi/2 > 0$ olduğundan kök vardır.`,
        steps: [
          String.raw`Denklemi $g(x) = x - \cos x = 0$ biçimine getirelim.`,
          String.raw`$x$ ve $\cos x$ fonksiyonları sürekli olduğundan farkları $g(x)$ de $\left[0, \frac{\pi}{2}\right]$ kapalı aralığında süreklidir.`,
          String.raw`Uç değerler: $g(0) = 0 - \cos 0 = -1 < 0$ ve $g\!\left(\frac{\pi}{2}\right) = \frac{\pi}{2} - \cos\!\left(\frac{\pi}{2}\right) = \frac{\pi}{2} > 0$.`,
          String.raw`Bolzano Teoremi gereği $\left(0, \frac{\pi}{2}\right)$ aralığında $g(c) = 0$, yani $c = \cos c$ eşitliğini sağlayan en az bir $c$ vardır.`,
        ],
      },
    ],
  },
];
