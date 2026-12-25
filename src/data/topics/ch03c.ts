import type { TopicContent } from '../../types/curriculum';

export const CH03C_TOPICS: TopicContent[] = [
  {
    id: 'ch3-t11',
    chapterId: 'ch3',
    number: '3.11',
    title: 'Parametrik Fonksiyonların Türevi',
    shortSummary: 'x = x(t), y = y(t) eğrilerinde dy/dx türevi ve belirli parametrede eğim.',
    pdfPages: 'Kitap s. 141–142',
    blocks: [
      { type: 'heading', text: 'Parametrik Eğri Fikri: Bir Hareketi Zamanla İzlemek' },
      {
        type: 'paragraph',
        text: String.raw`Şimdiye kadar eğrileri çoğunlukla $y = f(x)$ biçiminde, yani $y$'yi doğrudan $x$'e bağlayan tek bir denklemle inceledik. Fakat bir parçacığın düzlemdeki yörüngesini düşünün: bir çember, bir sikloid ya da kendi kendini kesen bir ilmek çoğu zaman tek bir $y = f(x)$ fonksiyonu olarak yazılamaz. Bunun yerine her iki koordinat da $t$ gibi üçüncü bir değişkene (parametreye, çoğu zaman zamana) bağlı verilir.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{cases}
x = u(t) \\
y = v(t)
\end{cases}
\qquad (t \in I \subseteq \mathbb{R})`,
        caption: String.raw`Düzlemde bir eğrinin parametrik temsili. $t$ değiştikçe $(x(t), y(t))$ noktası eğriyi çizer.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Bu durumda parametreyi yok edip $y$'yi $x$ cinsinden çözmeye çalışmadan da doğrudan $\frac{dy}{dx}$ teğet eğimini bulabiliriz. Üstelik parametreyi yok etmek çoğu zaman cebirsel olarak imkansız ya da gereksiz yere uzundur.`,
      },
      { type: 'heading', text: 'Türev Formülünün Zincir Kuralı ve Limit ile Çıkarılışı' },
      {
        type: 'paragraph',
        text: String.raw`$u(t)$ ve $v(t)$ fonksiyonları $t$ parametresine göre türevlenebilir olsun. Parametre $\Delta t$ kadar değiştiğinde yatay değişim $\Delta x = u(t + \Delta t) - u(t)$ ve düşey değişim $\Delta y = v(t + \Delta t) - v(t)$ olur. Her iki farkı $\Delta t$'ye bölerek oranı yazarız:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\frac{\Delta y}{\Delta x} &= \frac{v(t + \Delta t) - v(t)}{u(t + \Delta t) - u(t)} = \frac{\dfrac{v(t + \Delta t) - v(t)}{\Delta t}}{\dfrac{u(t + \Delta t) - u(t)}{\Delta t}} \\[8pt]
\text{Limit alırsak } (\Delta t \to 0 \implies \Delta x \to 0): \quad
\frac{dy}{dx} &= \lim_{\Delta t \to 0} \frac{\Delta y}{\Delta x} = \frac{\dfrac{dv}{dt}}{\dfrac{du}{dt}} = \frac{dy/dt}{dx/dt}
\end{aligned}`,
        caption: String.raw`$\frac{dx}{dt} \neq 0$ şartıyla $\frac{dy}{dx}$, düşey hızın yatay hıza oranıdır.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Aynı sonucu Zincir Kuralı ile de anında görebiliriz: eğer eğri yerel olarak $y = f(x)$ biçiminde temsil ediliyorsa $v(t) = f(u(t))$ yazılır. İki tarafın $t$'ye göre türevi alınırsa $v'(t) = f'(u(t)) \cdot u'(t)$ elde edilir; buradan $u'(t) \neq 0$ iken $f'(x) = \frac{v'(t)}{u'(t)}$ çıkar.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Parametrik Fonksiyonun Birinci Türevi (Newton Nokta Gösterimi)',
        body: [
          String.raw`$\dot{x} = \frac{dx}{dt}$ ve $\dot{y} = \frac{dy}{dt}$ kısaltmalarını kullanmak (Newton'un zamana göre türev gösterimi) hesapları oldukça sadeleştirir. Formülün geçerli olması için paydadaki $\dot{x}$ değerinin sıfırdan farklı olması gerekir.`,
        ],
        latex: String.raw`\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{\dot{y}}{\dot{x}} \qquad (\dot{x} \neq 0)`,
      },
      { type: 'heading', text: 'Yatay ve Düşey Teğetlerin Geometrik Yorumu' },
      {
        type: 'list',
        items: [
          String.raw`Yatay teğet: $\dot{y} = 0$ ve $\dot{x} \neq 0$ olan $t$ değerlerinde $\frac{dy}{dx} = 0$ olur; parçacık o anda yalnızca yatay yönde hareket etmektedir.`,
          String.raw`Düşey teğet: $\dot{x} = 0$ ve $\dot{y} \neq 0$ olan $t$ değerlerinde payda sıfırlandığından teğet doğrusu $x$-eksenine diktir (eğim tanımsızdır).`,
          String.raw`Tekil (duraklama) nokta: Hem $\dot{x} = 0$ hem $\dot{y} = 0$ ise eğim $\frac{0}{0}$ belirsizliğine düşer; bu durumda sivri köşe veya düğüm oluşabilir ve $\lim_{t \to t_0} \frac{\dot{y}(t)}{\dot{x}(t)}$ ayrıca incelenir.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Sık Yapılan Hata: $x$ Yerine $t$ Değerini Yerine Koymak',
        body: [
          String.raw`Soru belirli bir $x = x_0$ noktasındaki eğimi soruyorsa, önce $x(t) = x_0$ denklemini çözerek karşılık gelen $t_0$ parametresini bulmalı ve sonra $t_0$'ı $\frac{\dot{y}}{\dot{x}}$ ifadesinde yazmalısınız. $x_0$ sayısını doğrudan $t$ yerine koymak yanlış sonuç verir.`,
        ],
      },
      { type: 'heading', text: 'Özet Yol Haritası' },
      {
        type: 'table',
        headers: ['Adım', 'Yapılacak İşlem', 'Dikkat Edilecek Nokta'],
        rows: [
          ['1', String.raw`$\dot{x} = \frac{dx}{dt}$ ve $\dot{y} = \frac{dy}{dt}$ türevlerini al.`, String.raw`İkisi de $t$'ye göre türetilir.`],
          ['2', String.raw`$\frac{dy}{dx} = \frac{\dot{y}}{\dot{x}}$ oranını kur ve sadeleştir.`, String.raw`$\dot{x} \neq 0$ koşulunu kontrol et.`],
          ['3', String.raw`Verilen $t_0$ değerinde eğimi hesapla.`, String.raw`Nokta $(x(t_0), y(t_0))$ olarak bulunur.`],
        ],
        caption: String.raw`Parametrik birinci türev hesabında üç adımlı düzen.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'İkinci Türeve Hazırlık',
        body: [
          String.raw`Bu bölümde yalnızca birinci türev $\frac{dy}{dx}$ hesaplanır. Parametrik ikinci türev $\frac{d^2y}{dx^2}$ kesinlikle $\frac{\ddot{y}}{\ddot{x}}$ değildir; doğrusunun ispatı ve örnekleri 3.13 Yüksek Mertebeden Türevler konusunda verilir.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t11-ex-01',
        title: 'Sikloid Eğrisinde Teğet Eğimi',
        problem: String.raw`Parametrik denklemi $\begin{cases} x = 2(t - \sin t) \\ y = 2(1 - \cos t) \end{cases}$ olan sikloid eğrisinin $\frac{dy}{dx}$ türevini bulunuz ve $t = \frac{\pi}{2}$ noktasındaki eğimini hesaplayınız.`,
        steps: [
          String.raw`$x(t)$ ve $y(t)$ koordinatlarının $t$ parametresine göre türevlerini (trigonometrik türev kurallarıyla) ayrı ayrı alırız: $\dot{x} = \frac{dx}{dt} = 2(1 - \cos t)$ ve $\dot{y} = \frac{dy}{dt} = 2\sin t$.`,
          String.raw`Parametrik türev formülünü uygulayıp $2$ çarpanını sadeleştiririz: $\frac{dy}{dx} = \frac{\dot{y}}{\dot{x}} = \frac{2\sin t}{2(1 - \cos t)} = \frac{\sin t}{1 - \cos t}$ ($1 - \cos t \neq 0$, yani $t \neq 2k\pi$).`,
          String.raw`Yarım açı özdeşlikleriyle sade biçimi de görebiliriz: $\frac{\sin t}{1 - \cos t} = \frac{2\sin(t/2)\cos(t/2)}{2\sin^2(t/2)} = \cot\!\left(\frac{t}{2}\right)$.`,
          String.raw`$t = \frac{\pi}{2}$ değerini yerine yazarız: $y'\!\left(\frac{\pi}{2}\right) = \frac{\sin(\pi/2)}{1 - \cos(\pi/2)} = \frac{1}{1 - 0} = 1$.`,
        ],
        finalAnswer: String.raw`$\dfrac{dy}{dx} = \dfrac{\sin t}{1 - \cos t} = \cot\!\left(\dfrac{t}{2}\right), \quad y'\!\left(\dfrac{\pi}{2}\right) = 1$`,
      },
      {
        id: 'ch3-t11-ex-02',
        title: 'Üstel Parametrizasyon ve Teğet Doğrusu',
        problem: String.raw`$\begin{cases} x = e^{2t} \\ y = t e^{-t} \end{cases}$ eğrisinin $\frac{dy}{dx}$ türevini bulunuz ve $t = 0$ noktasına karşılık gelen teğet doğrusunun denklemini yazınız.`,
        steps: [
          String.raw`Koordinatların $t$'ye göre türevlerini Zincir ve Çarpım kurallarıyla hesaplarız: $\dot{x} = 2e^{2t}$ ve $\dot{y} = 1\cdot e^{-t} + t(-e^{-t}) = e^{-t}(1 - t)$.`,
          String.raw`$\dot{x} = 2e^{2t} > 0$ her $t \in \mathbb{R}$ için sıfırdan farklıdır; parametrik türev formülünü uygularız: $\frac{dy}{dx} = \frac{e^{-t}(1 - t)}{2e^{2t}} = \frac{1 - t}{2e^{3t}}$.`,
          String.raw`$t = 0$ için eğri üzerindeki nokta $(x(0), y(0)) = (e^0, 0\cdot e^0) = (1, 0)$ ve teğet eğimi $m = \frac{1 - 0}{2e^0} = \frac{1}{2}$ olarak bulunur.`,
          String.raw`Nokta-eğim doğru denklemini $y - y_0 = m(x - x_0)$ yazarız: $y - 0 = \frac{1}{2}(x - 1)$, yani $y = \frac{1}{2}x - \frac{1}{2}$.`,
        ],
        finalAnswer: String.raw`$\dfrac{dy}{dx} = \dfrac{1 - t}{2e^{3t}}, \quad \text{teğet doğrusu: } y = \dfrac{1}{2}x - \dfrac{1}{2}$`,
      },
      {
        id: 'ch3-t11-ex-03',
        title: 'Rasyonel Parametrizasyon (Descartes Yaprağı)',
        problem: String.raw`$\begin{cases} x = \dfrac{3t}{1 + t^3} \\ y = \dfrac{3t^2}{1 + t^3} \end{cases}$ ($t \neq -1$) eğrisinin $t = 1$ noktasındaki $\frac{dy}{dx}$ eğimini hesaplayınız.`,
        steps: [
          String.raw`Bölüm kuralını $x(t)$'ye uygularız: $\dot{x} = \frac{3(1 + t^3) - 3t(3t^2)}{(1 + t^3)^2} = \frac{3 + 3t^3 - 9t^3}{(1 + t^3)^2} = \frac{3 - 6t^3}{(1 + t^3)^2}$.`,
          String.raw`Bölüm kuralını $y(t)$'ye uygularız: $\dot{y} = \frac{6t(1 + t^3) - 3t^2(3t^2)}{(1 + t^3)^2} = \frac{6t + 6t^4 - 9t^4}{(1 + t^3)^2} = \frac{6t - 3t^4}{(1 + t^3)^2}$.`,
          String.raw`Paydadaki ortak $(1 + t^3)^2$ çarpanını sadeleştirerek oranı kurarız: $\frac{dy}{dx} = \frac{6t - 3t^4}{3 - 6t^3} = \frac{t(2 - t^3)}{1 - 2t^3}$.`,
          String.raw`$t = 1$ değerini yerine yazarız: $y'(1) = \frac{1(2 - 1)}{1 - 2} = \frac{1}{-1} = -1$. (Geometrik olarak bu nokta $(x(1), y(1)) = \left(\frac{3}{2}, \frac{3}{2}\right)$ yaprağın simetri ucudur.)`,
        ],
        finalAnswer: String.raw`$\dfrac{dy}{dx} = \dfrac{t(2 - t^3)}{1 - 2t^3}, \quad y'(1) = -1$`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t11-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$\begin{cases} x = 5\cos t \\ y = 2\sin t \end{cases}$ elipsinde $\frac{dy}{dx}$ türevini bulunuz ve $t = \frac{\pi}{6}$ anındaki değerini hesaplayınız.`,
        hint: String.raw`Önce $\dot{x}$ ve $\dot{y}$ türevlerini alın, sonra $\frac{\dot{y}}{\dot{x}}$ oranında $\cot t$ biçimine sadeleştirin.`,
        answer: String.raw`$\dfrac{dy}{dx} = -\dfrac{2}{5}\cot t, \quad y'\!\left(\dfrac{\pi}{6}\right) = -\dfrac{2\sqrt{3}}{5}$`,
        steps: [
          String.raw`$\dot{x} = \frac{dx}{dt} = -5\sin t$ ve $\dot{y} = \frac{dy}{dt} = 2\cos t$.`,
          String.raw`Parametrik türev: $\frac{dy}{dx} = \frac{2\cos t}{-5\sin t} = -\frac{2}{5}\cot t$ ($\sin t \neq 0$).`,
          String.raw`$t = \frac{\pi}{6}$ için $\cot\!\left(\frac{\pi}{6}\right) = \sqrt{3}$ olduğundan $y'\!\left(\frac{\pi}{6}\right) = -\frac{2\sqrt{3}}{5}$.`,
        ],
      },
      {
        id: 'ch3-t11-try-02',
        difficulty: 'Orta',
        prompt: String.raw`$\begin{cases} x = t^2 - 1 \\ y = t^3 - 3t \end{cases}$ eğrisinin yatay ve düşey teğetlere sahip olduğu $(x, y)$ noktalarını belirleyiniz.`,
        hint: String.raw`Yatay teğet için $\dot{y} = 0, \dot{x} \neq 0$; düşey teğet için $\dot{x} = 0, \dot{y} \neq 0$ şartlarını çözün.`,
        answer: String.raw`Yatay teğet: $(0, -2)$ ve $(0, 2)$; düşey teğet: $(-1, 0)$`,
        steps: [
          String.raw`Türevler: $\dot{x} = 2t$ ve $\dot{y} = 3t^2 - 3 = 3(t - 1)(t + 1)$.`,
          String.raw`Yatay teğet: $\dot{y} = 0 \implies t = 1$ veya $t = -1$. Her iki değerde de $\dot{x} \neq 0$ olduğundan yatay teğet noktaları $(1^2 - 1, 1 - 3) = (0, -2)$ ve $((-1)^2 - 1, -1 + 3) = (0, 2)$ olur.`,
          String.raw`Düşey teğet: $\dot{x} = 0 \implies t = 0$. Bu değerde $\dot{y}(0) = -3 \neq 0$ olduğundan düşey teğet noktası $(0 - 1, 0) = (-1, 0)$ olur.`,
        ],
      },
      {
        id: 'ch3-t11-try-03',
        difficulty: 'İleri',
        prompt: String.raw`$\begin{cases} x = \ln(1 + t^2) \\ y = \arctan t \end{cases}$ eğrisinin $t \neq 0$ için $\frac{dy}{dx}$ türevini bulunuz ve $t = 1$ değerindeki eğimi hesaplayınız.`,
        hint: String.raw`Her iki türevde de $\frac{1}{1 + t^2}$ çarpanı ortak çıkacaktır.`,
        answer: String.raw`$\dfrac{dy}{dx} = \dfrac{1}{2t}, \quad y'(1) = \dfrac{1}{2}$`,
        steps: [
          String.raw`Logaritma ve zincir kuralıyla $\dot{x} = \frac{2t}{1 + t^2}$; ters trigonometrik türevle $\dot{y} = \frac{1}{1 + t^2}$.`,
          String.raw`Oran: $\frac{dy}{dx} = \frac{1/(1 + t^2)}{2t/(1 + t^2)} = \frac{1}{2t}$ ($t \neq 0$).`,
          String.raw`$t = 1$ için $y'(1) = \frac{1}{2\cdot 1} = \frac{1}{2}$.`,
        ],
      },
    ],
  },
  {
    id: 'ch3-t12',
    chapterId: 'ch3',
    number: '3.12',
    title: 'Kapalı Fonksiyonların Türevi',
    shortSummary: 'F(x, y) = 0 bağıntılarında zincir kuralıyla doğrudan türev ve kısmi türev kısayolu.',
    pdfPages: 'Kitap s. 142',
    blocks: [
      { type: 'heading', text: 'Kapalı Bağıntı Nedir ve Neden $y$ Fonksiyon Gibi Davranır?' },
      {
        type: 'paragraph',
        text: String.raw`Bir çember ($x^2 + y^2 = 25$) veya Descartes yaprağı ($x^3 + y^3 = 3xy$) gibi eğriler $F(x, y) = 0$ biçiminde verilir. Burada $y$ tek başına bırakılmamış, $x$ ile iç içe yazılmıştır. Yine de eğrinin belirli bir bölgesi üzerinde $y$'yi $x$'e bağlı gizli (bilinmeyen) bir fonksiyon $y = y(x)$ gibi düşünürüz.`,
      },
      {
        type: 'paragraph',
        text: String.raw`En kritik sezgi şudur: $x$ değişkenine göre türev alırken $x$ içeren terimleri her zamanki gibi türetiriz, fakat $y$ içeren her terimi bir bileşke fonksiyon gibi görür ve Zincir Kuralı gereği $y'$ (yani $\frac{dy}{dx}$) çarpanını mutlaka ekleriz:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\frac{d}{dx}(y^n) &= n y^{n-1} \cdot y' \\[4pt]
\frac{d}{dx}(xy) &= 1\cdot y + x\cdot y' = y + xy' \qquad (\text{çarpım kuralı}) \\[4pt]
\frac{d}{dx}(\sin y) &= (\cos y) \cdot y'
\end{aligned}`,
        caption: String.raw`Kapalı türev alırken $y = y(x)$ olduğu için her $y$ türevinin yanına $y'$ çarpanı gelir.`,
      },
      { type: 'heading', text: 'Yöntem 1: Doğrudan Zincir Kuralı' },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`$F(x, y) = 0$ eşitliğinin her iki tarafının $x$'e göre türevini al; $y$ gördüğün yerde Zincir Kuralı gereği $y'$ çarpanını unutma.`,
          String.raw`$y'$ içeren tüm terimleri eşitliğin bir tarafında, diğer terimleri öbür tarafta topla.`,
          String.raw`$y'$ ortak çarpan parantezine al ve katsayıya bölerek $y'$ ifadesini yalnız bırak.`,
        ],
      },
      { type: 'heading', text: 'Yöntem 2: Kısmi Türev Kısayolu' },
      {
        type: 'paragraph',
        text: String.raw`İkinci bir yol olarak $F(x, y) = 0$ eşitliğini iki değişkenli bir fonksiyonun sıfır seviye eğrisi olarak düşünelim. $x$'teki küçük değişim $F$'yi $F_x$ kadar, $y$'deki değişim ise $F_y \cdot y'$ kadar etkiler. Eşitlik sürekli $0$ kaldığına göre toplam değişim sıfır olmalıdır: $F_x + F_y y' = 0$.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Kapalı Fonksiyon Türev Formülü (Kısmi Türev Kısayolu)',
        body: [
          String.raw`Burada $F_x = \frac{\partial F}{\partial x}$ ($y$ sabit tutularak alınan türev) ve $F_y = \frac{\partial F}{\partial y}$ ($x$ sabit tutularak alınan türev) kısmi türevleridir. Paydadaki $F_y \neq 0$ şartı, o noktada yerel olarak $y = y(x)$ fonksiyonunun tanımlı olmasının ana koşuludur.`,
        ],
        latex: String.raw`\frac{dy}{dx} = y' = -\frac{F_x}{F_y} \qquad (F_y \neq 0)`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Eksi İşareti ve Sabit Terim Uyarısı',
        body: [
          String.raw`Kısmi türev kısayolunu kullanmadan önce tüm terimleri tek bir tarafa toplayıp $F(x, y) = 0$ biçimine getirin ve formülün başındaki eksi ($-$) işaretini atlamayın. Kısmi türev alırken sabit sayıyı sıfırlamak kolaydır, fakat her iki tarafı da $F$'de toplamazsanız işaret hatası oluşabilir.`,
        ],
      },
      { type: 'heading', text: 'İki Yöntemin Karşılaştırması' },
      {
        type: 'table',
        headers: ['Özellik', 'Doğrudan Zincir Kuralı', String.raw`Kısmi Türev Kısayolu ($-F_x/F_y$)`],
        rows: [
          ['Sezgi', String.raw`Her $y$ terimine $y'$ çarpanı eklenir.`, String.raw`Eşitlikte $x$ ve $y$ ayrı ayrı sabitlenerek türetilir.`],
          ['Hız', String.raw`Tek satırda sade bağıntılarda rahattır.`, String.raw`Çok terimli ve karmaşık polinom/üs ifadelerinde çok hızlıdır.`],
          ['İkinci türev', String.raw`$y'$ elde edilen satır tekrar türetilebilir.`, String.raw`Önce birinci türevi hızlıca bulmak için idealdir.`],
        ],
        caption: String.raw`Sınavda bir yöntemle çözüp diğeriyle kontrol etmek en güvenli tekniktir.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Sadece $x = x_0$ Verildiğinde Önce $y_0$ Değerini Bulun',
        body: [
          String.raw`Kapalı bağıntının türevi genelde hem $x$ hem $y$ içerir. Soru yalnız $x = x_0$ noktasındaki eğimi soruyorsa, önce asıl $F(x_0, y) = 0$ denkleminden $y_0$ değerini (ya da değerlerini) bulmalısınız. Aynı $x_0$ için birden fazla $y_0$ çıkabilir (örneğin bir çemberin alt ve üst yarısı).`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t12-ex-01',
        title: 'Genel İkinci Derece Eğri: İki Yöntemle Çözüm',
        problem: String.raw`$x^2 + y^2 - 3xy + x - y = 0$ bağıntısı ile tanımlanan kapalı fonksiyonun $y'$ türevini hem doğrudan Zincir Kuralı hem de kısmi türev kısayolu ile bulunuz.`,
        steps: [
          String.raw`Yöntem 1 (Doğrudan Zincir Kuralı): Her iki tarafın $x$'e göre türevini alırız; $(-3xy)' = -3(y + xy')$ çarpım kuralına ve $(y^2)' = 2yy'$ zincir kuralına dikkat ederiz: $2x + 2yy' - 3y - 3xy' + 1 - y' = 0$.`,
          String.raw`$y'$ içeren terimleri solda gruplar, kalanları sağa geçiririz: $(2y - 3x - 1)y' = -2x + 3y - 1$.`,
          String.raw`Paydadaki ifade sıfırdan farklı iken böleriz: $y' = \frac{3y - 2x - 1}{2y - 3x - 1}$.`,
          String.raw`Yöntem 2 (Kısmi Türev Kısayolu): $F(x, y) = x^2 + y^2 - 3xy + x - y$ için $F_x = 2x - 3y + 1$ ve $F_y = 2y - 3x - 1$ bulunur. Formülde yerine koyarsak $y' = -\frac{F_x}{F_y} = -\frac{2x - 3y + 1}{2y - 3x - 1} = \frac{3y - 2x - 1}{2y - 3x - 1}$ ile birebir aynı sonuç çıkar.`,
        ],
        finalAnswer: String.raw`$y' = \dfrac{3y - 2x - 1}{2y - 3x - 1} \quad (2y - 3x - 1 \neq 0)$`,
      },
      {
        id: 'ch3-t12-ex-02',
        title: 'Descartes Yaprağı (Folium of Descartes)',
        problem: String.raw`$x^3 + y^3 = 3xy$ eğrisi için $y'$ türevini iki yöntemle de bulunuz ve $\left(\frac{3}{2}, \frac{3}{2}\right)$ noktasındaki teğet eğimini hesaplayınız.`,
        steps: [
          String.raw`Doğrudan yöntemle her iki tarafın $x$'e göre türevini alırız: $3x^2 + 3y^2 y' = 3y + 3xy'$. Her terimi $3$ ile sadeleştiririz: $x^2 + y^2 y' = y + xy'$.`,
          String.raw`$y'$ terimlerini bir araya getiririz: $(y^2 - x)y' = y - x^2 \implies y' = \frac{y - x^2}{y^2 - x}$ ($y^2 \neq x$).`,
          String.raw`Kısmi türevle kontrol: $F(x, y) = x^3 + y^3 - 3xy = 0$ için $F_x = 3x^2 - 3y$ ve $F_y = 3y^2 - 3x$. Dolayısıyla $y' = -\frac{3x^2 - 3y}{3y^2 - 3x} = \frac{y - x^2}{y^2 - x}$.`,
          String.raw`$\left(\frac{3}{2}, \frac{3}{2}\right)$ noktasının eğri üzerinde olduğunu kontrol edelim: $\left(\frac{3}{2}\right)^3 + \left(\frac{3}{2}\right)^3 = \frac{27}{4} = 3\cdot\frac{3}{2}\cdot\frac{3}{2}$. Eğimi hesaplarsak $y' = \frac{3/2 - 9/4}{9/4 - 3/2} = \frac{-3/4}{3/4} = -1$.`,
        ],
        finalAnswer: String.raw`$y' = \dfrac{y - x^2}{y^2 - x}, \quad m\!\left(\dfrac{3}{2}, \dfrac{3}{2}\right) = -1$`,
      },
      {
        id: 'ch3-t12-ex-03',
        title: 'Trigonometrik Kapalı Bağıntı',
        problem: String.raw`$x = y + \tan y$ bağıntısından $y'$ türevini bulunuz ve $y = \frac{\pi}{4}$ noktasındaki değerini hesaplayınız.`,
        steps: [
          String.raw`Her iki tarafın $x$'e göre türevini alırız; $(\tan y)' = (1 + \tan^2 y)y'$ özdeşliğini kullanırız: $1 = y' + (1 + \tan^2 y)y'$.`,
          String.raw`$y'$ parantezine alırız: $1 = (2 + \tan^2 y)y'$. Payda $2 + \tan^2 y \ge 2 > 0$ olduğundan her tanımlı noktada sıfırdan farklıdır.`,
          String.raw`Kısmi türevle doğrulama: $F(x, y) = y + \tan y - x = 0 \implies F_x = -1$ ve $F_y = 1 + \sec^2 y = 2 + \tan^2 y$, yani $y' = -\frac{-1}{2 + \tan^2 y} = \frac{1}{2 + \tan^2 y}$.`,
          String.raw`$y = \frac{\pi}{4}$ için $\tan\!\left(\frac{\pi}{4}\right) = 1$ olduğundan $y' = \frac{1}{2 + 1^2} = \frac{1}{3}$ bulunur.`,
        ],
        finalAnswer: String.raw`$y' = \dfrac{1}{2 + \tan^2 y}, \quad y'\big|_{y=\pi/4} = \dfrac{1}{3}$`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t12-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$x^{2/3} + y^{2/3} = 4$ (astroid eğrisi) bağıntısı için $y'$ türevini $x$ ve $y$ cinsinden bulunuz ($x \neq 0$).`,
        hint: String.raw`Kuvvet kuralını ve zincir kuralını her iki terime uygulayın; $\frac{2}{3}$ katsayısı sadeleşecektir.`,
        answer: String.raw`$y' = -\sqrt[3]{\dfrac{y}{x}}$`,
        steps: [
          String.raw`$x$'e göre türev alırsak $\frac{2}{3}x^{-1/3} + \frac{2}{3}y^{-1/3} y' = 0$.`,
          String.raw`$\frac{2}{3}$ ile sadeleştirip $y'$ terimini yalnız bırakırız: $y^{-1/3} y' = -x^{-1/3}$.`,
          String.raw`Her iki tarafı $y^{1/3}$ ile çarparız: $y' = -\frac{y^{1/3}}{x^{1/3}} = -\sqrt[3]{\frac{y}{x}}$.`,
        ],
      },
      {
        id: 'ch3-t12-try-02',
        difficulty: 'Orta',
        prompt: String.raw`$4xy^2 + x^3 + 2y - 4 = 0$ bağıntısıyla tanımlanan $y = f(x)$ fonksiyonunun $x = 0$ noktasındaki $y'$ türevini hesaplayınız.`,
        hint: String.raw`Önce denklemde $x = 0$ koyup karşılık gelen $y$ değerini bulun, sonra kapalı türevi hesaplayın.`,
        answer: String.raw`$y'(0) = -8$`,
        steps: [
          String.raw`$x = 0$ değerini denklemde yazarsak $0 + 0 + 2y - 4 = 0 \implies y = 2$ olur.`,
          String.raw`$x$'e göre kapalı türev alırsak $(4y^2 + 8xyy') + 3x^2 + 2y' = 0$.`,
          String.raw`$x = 0$ ve $y = 2$ koyarsak $4(4) + 0 + 0 + 2y' = 0 \implies 16 + 2y' = 0 \implies y'(0) = -8$.`,
        ],
      },
      {
        id: 'ch3-t12-try-03',
        difficulty: 'İleri',
        prompt: String.raw`$e^{xy} + 3y + y\ln x = 2x - 1$ ($x > 0$) bağıntısıyla verilen fonksiyonun $x = 1$ noktasındaki $y'(1)$ değerini bulunuz.`,
        hint: String.raw`$x = 1$ koyduğunuzda $e^y + 3y$ fonksiyonunun $y$'de kesin artan olduğunu kullanarak tek çözümü görün.`,
        answer: String.raw`$y'(1) = \dfrac{1}{2}$`,
        steps: [
          String.raw`$x = 1$ için $\ln 1 = 0$ olduğundan $e^y + 3y = 1$ elde edilir. $h(y) = e^y + 3y$ kesin artan ($h'(y) = e^y + 3 > 0$) ve $h(0) = 1$ olduğundan tek çözüm $y = 0$'dır.`,
          String.raw`Her iki tarafın $x$'e göre türevini alırız: $e^{xy}(y + xy') + 3y' + y'\ln x + \frac{y}{x} = 2$.`,
          String.raw`$x = 1$ ve $y = 0$ koyarsak $e^0(0 + y') + 3y' + 0 + 0 = 2 \implies 4y' = 2 \implies y'(1) = \frac{1}{2}$.`,
        ],
      },
    ],
  },
  {
    id: 'ch3-t13',
    chapterId: 'ch3',
    number: '3.13',
    title: 'Yüksek Mertebeden Türevler',
    shortSummary: 'n. mertebeden türev örüntüleri, Leibniz çarpım formülü ve parametrik ikinci türev.',
    pdfPages: 'Kitap s. 143–149',
    blocks: [
      { type: 'heading', text: 'Türevin Türevi ve Gösterim Biçimleri' },
      {
        type: 'paragraph',
        text: String.raw`Bir $y = f(x)$ fonksiyonunun birinci türevi $y' = f'(x)$ de yeni bir fonksiyondur. Eğer bu fonksiyon da türevlenebilirse onun türevine ikinci türev denir. Benzer biçimde bir önceki türevin türevini alarak üçüncü, dördüncü ve genel olarak $n$. mertebeden türevlere ulaşırız. Fizikte konumun birinci türevi hızı, ikinci türevi ivmeyi, üçüncü türevi ise sarsıntıyı (jerk) verir.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\text{1. türev:} \quad & y' = f'(x) = \frac{dy}{dx} \\[4pt]
\text{2. türev:} \quad & y'' = f''(x) = \frac{d}{dx}\!\left(\frac{dy}{dx}\right) = \frac{d^2y}{dx^2} \\[4pt]
\text{3. türev:} \quad & y''' = f'''(x) = \frac{d^3y}{dx^3} \\[4pt]
n\text{. türev:} \quad & y^{(n)} = f^{(n)}(x) = \frac{d}{dx}\!\left(\frac{d^{n-1}y}{dx^{n-1}}\right) = \frac{d^n y}{dx^n}
\end{aligned}`,
        caption: String.raw`$n \ge 4$ olduğunda çentik saymak zorlaştığı için mertebe parantez içinde yazılır.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Gösterim Ayrımı: $y^{(n)}$ ile $y^n$ Aynı Şey Değildir',
        body: [
          String.raw`Parantezli $y^{(n)}$, $n$. mertebeden türevi; parantezsiz $y^n$ ise $y$ fonksiyonunun $n$. kuvvetini gösterir. Benzer biçimde $\frac{d^2 y}{dx^2}$ ifadesinde kare işareti payda operatörün üzerinde, paydada ise $dx$ diferansiyelinin tamamının üzerindedir; $\left(\frac{dy}{dx}\right)^2$ ile karıştırmayınız.`,
        ],
      },
      { type: 'heading', text: 'Polinomların Türevleri ve Faktöriyel Davranışı' },
      {
        type: 'paragraph',
        text: String.raw`$f(x) = x^k$ ($k \in \mathbb{N}$) polinomunun her türevi dereceyi $1$ düşürür ve eski üssü öne çarpan olarak getirir. Bu nedenle $k$. türev sabit $k!$ olur ve $k$'dan büyük tüm türevler sıfır çıkar. Bu gözlem birazdan göreceğimiz Leibniz formülünün motoru olacaktır:`,
      },
      {
        type: 'formula',
        latex: String.raw`\frac{d^n}{dx^n}(x^k) = \begin{cases}
\dfrac{k!}{(k-n)!} x^{k-n}, & 0 \le n < k \\[6pt]
k!, & n = k \\[6pt]
0, & n > k
\end{cases}`,
        caption: String.raw`Polinomların yüksek mertebeden türevleri bir noktadan sonra tamamen sıfırlanır.`,
      },
      { type: 'heading', text: '$n$. Mertebeden Türev Örüntülerini Keşfetmek' },
      {
        type: 'paragraph',
        text: String.raw`Standart fonksiyonlarda $n$. türev formülünü ezberlemek yerine ilk $3$–$4$ türevi alt alta yazıp işareti, katsayıyı (faktöriyeli ya da üssü) ve faz kaymasını izleriz. Örneğin $f(x) = \ln x$ için:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
f'(x) &= x^{-1} = (-1)^0 \frac{0!}{x^1} \\[4pt]
f''(x) &= -x^{-2} = (-1)^1 \frac{1!}{x^2} \\[4pt]
f'''(x) &= 2x^{-3} = (-1)^2 \frac{2!}{x^3} \\[4pt]
f^{(4)}(x) &= -6x^{-4} = (-1)^3 \frac{3!}{x^4}
\end{aligned}
\quad \implies \quad
f^{(n)}(x) = (-1)^{n-1}\frac{(n-1)!}{x^n} \;\; (n \ge 1)`,
        caption: String.raw`Her adımda üs $1$ küçülürken işaret tersine döner ve bir sonraki tamsayı faktöriyele eklenir.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Trigonometrik fonksiyonlarda ise türev her seferinde fazı $\frac{\pi}{2}$ radyan ileri taşır: $\cos \theta = \sin\!\left(\theta + \frac{\pi}{2}\right)$ ve $-\sin \theta = \cos\!\left(\theta + \frac{\pi}{2}\right)$. Zincir kuralından gelen $a$ çarpanı $n$ kez çarpıldığı için $a^n$ oluşur:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\text{Sinüs:} \quad & \frac{d^n}{dx^n}\big[\sin(ax)\big] = a^n \sin\!\left(ax + n\frac{\pi}{2}\right) \\[6pt]
\text{Kosinüs:} \quad & \frac{d^n}{dx^n}\big[\cos(ax)\big] = a^n \cos\!\left(ax + n\frac{\pi}{2}\right)
\end{aligned}`,
        caption: String.raw`$\frac{\pi}{2}$ faz kayması dört adımda bir tam tur ($2\pi$) yaparak kendini tekrarlar.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Rasyonel bir ifadenin $n$. türevini bulmanın anahtarı ise onu basit kesirlere ayırmaktır. Örneğin $\frac{1}{ax+b} = (ax+b)^{-1}$ için ilk birkaç türev alındıktan sonra genel kalıp anında ortaya çıkar:`,
      },
      {
        type: 'table',
        headers: ['Fonksiyon $f(x)$', '$n$. Türev $f^{(n)}(x)$', 'Geçerlilik'],
        rows: [
          [String.raw`$e^{ax}$`, String.raw`$a^n e^{ax}$`, String.raw`$n \ge 0$`],
          [String.raw`$\sin(ax)$`, String.raw`$a^n \sin\!\left(ax + n\frac{\pi}{2}\right)$`, String.raw`$n \ge 0$`],
          [String.raw`$\cos(ax)$`, String.raw`$a^n \cos\!\left(ax + n\frac{\pi}{2}\right)$`, String.raw`$n \ge 0$`],
          [String.raw`$\dfrac{1}{ax + b}$`, String.raw`$(-1)^n \dfrac{n!\, a^n}{(ax + b)^{n+1}}$`, String.raw`$n \ge 0, \; ax+b \neq 0$`],
          [String.raw`$\ln(ax + b)$`, String.raw`$(-1)^{n-1} \dfrac{(n-1)!\, a^n}{(ax + b)^n}$`, String.raw`$n \ge 1, \; ax+b > 0$`],
          [String.raw`$\sqrt{x}$`, String.raw`$(-1)^{n-1} \dfrac{1\cdot 3 \cdots (2n-3)}{2^n}\, x^{-(2n-1)/2}$`, String.raw`$n \ge 2, \; x > 0$`],
        ],
        caption: String.raw`Temel fonksiyonların $n$. mertebeden türev tablosu.`,
      },
      { type: 'heading', text: 'Leibniz Çarpım Formülü' },
      {
        type: 'paragraph',
        text: String.raw`İki fonksiyonun çarpımının $1$. ve $2$. türevlerini açtığımızda katsayıların binom açılımıyla $(u + v)^n$ birebir aynı olduğunu fark ederiz. Bu gözlem bize $n$. türev için Leibniz formülünü verir:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
n = 1: \quad (uv)' &= u'v + uv' = \binom{1}{0}u^{(0)}v^{(1)} + \binom{1}{1}u^{(1)}v^{(0)} \\[6pt]
n = 2: \quad (uv)'' &= (u'v + uv')' = u''v + u'v' + u'v' + uv'' \\
&= \binom{2}{0}u^{(0)}v^{(2)} + \binom{2}{1}u^{(1)}v^{(1)} + \binom{2}{2}u^{(2)}v^{(0)}
\end{aligned}`,
        caption: String.raw`Çarpım kuralı art arda uygulandığında Pascal üçgeni katsayıları ($1, 1$; $1, 2, 1$; ...) kendiliğinden belirir.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Leibniz Çarpım Formülü',
        body: [
          String.raw`$u(x)$ ve $v(x)$ fonksiyonları $n$ kez türevlenebilir ise çarpımlarının $n$. türevi binom katsayıları $\binom{n}{k} = \frac{n!}{k!(n-k)!}$ ile yazılır. Burada $u^{(0)} = u$ ve $v^{(0)} = v$ kabul edilir.`,
          String.raw`Pratik strateji: Çarpanlardan biri polinom ise onu mutlaka $u(x)$ seçin; böylece $k$ polinomun derecesini geçtiğinde tüm kalan terimler sıfırlanır ve 25. veya 30. türev bile yalnızca 3–4 terimden oluşur.`,
        ],
        latex: String.raw`(u \cdot v)^{(n)} = \sum_{k=0}^{n} \binom{n}{k}\, u^{(k)}\, v^{(n-k)}`,
      },
      { type: 'heading', text: 'Kapalı Fonksiyonlarda İkinci Türev Dikkat Noktası' },
      {
        type: 'paragraph',
        text: String.raw`$F(x, y) = 0$ kapalı denkleminden $y''$ bulmak için önce $y'$ ifadesini elde eder, sonra tekrar $x$'e göre türev alır ve ortaya çıkan $y'$ yerine az önce bulduğumuz ifadeyi (veya sayısal değeri) yazarız.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Önce Birinci Türevin Varlığını Kontrol Edin',
        body: [
          String.raw`Örneğin $x^3 + 2y^2 - 3xy - 4y + 2 = 0$ eğrisinde $x = 0$ için $2(y - 1)^2 = 0 \implies y = 1$ çıkar. Ancak $y' = \frac{3y - 3x^2}{4y - 3x - 4}$ kesrinin paydası $(0, 1)$ noktasında $4 - 0 - 4 = 0$ olur. Birinci türev tanımlı olmadığı için ikinci türev de mevcut değildir.`,
        ],
      },
      { type: 'heading', text: 'Parametrik İkinci Türev Tuzağı' },
      {
        type: 'paragraph',
        text: String.raw`Birinci türev $\frac{dy}{dx} = \frac{\dot{y}}{\dot{x}}$ olduğu için öğrencilerin en sık düştüğü tuzak, ikinci türevi yanlışlıkla $\frac{\ddot{y}}{\ddot{x}}$ sanmaktır. Oysa ikinci türev, $y'$ fonksiyonunun tekrar $x$'e göre (t'ye göre değil!) türevidir. Dolayısıyla 3.11'deki parametrik kuralı $y'$ fonksiyonuna bir kez daha uygularız:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\frac{d^2y}{dx^2} &= \frac{d}{dx}(y') = \frac{\dfrac{d}{dt}(y')}{\dfrac{dx}{dt}} = \frac{\dfrac{d}{dt}\!\left(\dfrac{\dot{y}}{\dot{x}}\right)}{\dot{x}} \\[8pt]
&= \frac{\dfrac{\ddot{y}\,\dot{x} - \dot{y}\,\ddot{x}}{(\dot{x})^2}}{\dot{x}} = \frac{\dot{x}\,\ddot{y} - \ddot{x}\,\dot{y}}{(\dot{x})^3} \qquad (\dot{x} \neq 0)
\end{aligned}`,
        caption: String.raw`Bölüm kuralından gelen pay ve paydadaki ekstra $\dot{x}$ çarpanı, paydada $(\dot{x})^3$ oluşturur.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Büyük Tuzak: $\dfrac{d^2y}{dx^2} \neq \dfrac{\ddot{y}}{\ddot{x}}$',
        body: [
          String.raw`Parametrik bir eğride $\ddot{y}/\ddot{x}$ yalnızca iki ivme bileşeninin oranıdır; eğrinin içbükeyliğini (konkavlığını) belirleyen $\frac{d^2y}{dx^2}$ değeriyle genellikle işareti bile uyuşmaz. Aşağıdaki elips örneğinde bu farkı somut olarak göreceksiniz.`,
        ],
      },
      { type: 'heading', text: 'Özet: Hangi Yöntemi Ne Zaman Kullanmalı?' },
      {
        type: 'table',
        headers: ['İfade Türü', 'Önerilen Araç'],
        rows: [
          [String.raw`$\ln(ax+b)$, $\sin(ax)$, $\frac{1}{ax+b}$`, String.raw`İlk 3–4 türevden örüntü çıkarma`],
          [String.raw`$\frac{x}{x^2-1}$, $\ln(x^2+x-2)$`, String.raw`Basit kesirlere / logaritma toplamına ayırma`],
          [String.raw`$x^2\sin x$, $e^x(x^2+3)$, $x^4\ln x$`, String.raw`Leibniz çarpım formülü ($u =$ polinom)`],
          [String.raw`$x = u(t), \; y = v(t)$`, String.raw`$\dfrac{\dot{x}\ddot{y} - \ddot{x}\dot{y}}{(\dot{x})^3}$ formülü`],
        ],
        caption: String.raw`Yüksek mertebeden türev sorularında hızlı araç seçimi.`,
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t13-ex-01',
        title: 'Basit Kesirlere Ayırarak $n$. Türev',
        problem: String.raw`$f(x) = \dfrac{x}{x^2 - 1}$ ($x \neq \pm 1$) fonksiyonunun $n$. mertebeden türevini bulunuz ve $f^{(n)}(0)$ değerini $n$'nin tek veya çift olma durumuna göre ifade ediniz.`,
        steps: [
          String.raw`Paydayı çarpanlarına ayırıp basit kesirlere böleriz: $\frac{x}{(x-1)(x+1)} = \frac{1}{2}\left(\frac{1}{x - 1} + \frac{1}{x + 1}\right)$. (Kontrol: $\frac{(x+1)+(x-1)}{2(x^2-1)} = \frac{x}{x^2-1}$.)`,
          String.raw`$\frac{d^n}{dx^n}\!\left(\frac{1}{x + c}\right) = (-1)^n \frac{n!}{(x + c)^{n+1}}$ kalıbını her iki terime uygularız: $f^{(n)}(x) = \frac{(-1)^n n!}{2}\left[\frac{1}{(x - 1)^{n+1}} + \frac{1}{(x + 1)^{n+1}}\right]$.`,
          String.raw`$x = 0$ değerini yerine yazarız: $f^{(n)}(0) = \frac{(-1)^n n!}{2}\left[\frac{1}{(-1)^{n+1}} + 1\right] = \frac{(-1)^n n!}{2}\left[(-1)^{n+1} + 1\right]$.`,
          String.raw`$n$ tek ise $n+1$ çifttir, $(-1)^{n+1} = 1$ ve $(-1)^n = -1$ olur; dolayısıyla $f^{(n)}(0) = \frac{-n!(2)}{2} = -n!$. $n$ çift ise $n+1$ tektir, $(-1)^{n+1} = -1$ olur ve parantez sıfırlanır: $f^{(n)}(0) = 0$. (Tek fonksiyonların çift mertebeden türevleri $0$'da sıfırdır.)`,
        ],
        finalAnswer: String.raw`$f^{(n)}(x) = \dfrac{(-1)^n n!}{2}\left[\dfrac{1}{(x-1)^{n+1}} + \dfrac{1}{(x+1)^{n+1}}\right], \quad f^{(n)}(0) = \begin{cases} -n!, & n \text{ tek} \\ 0, & n \text{ çift} \end{cases}$`,
      },
      {
        id: 'ch3-t13-ex-02',
        title: 'Leibniz Formülü: $(x^2 \sin x)^{(30)}$',
        problem: String.raw`Leibniz çarpım formülünü kullanarak $f(x) = x^2 \sin x$ fonksiyonunun $30$. türevini $f^{(30)}(x)$ hesaplayınız.`,
        steps: [
          String.raw`Polinom çarpanını $u(x) = x^2$, diğerini $v(x) = \sin x$ seçeriz. $u' = 2x$, $u'' = 2$ ve $k \ge 3$ için $u^{(k)} = 0$ olduğundan Leibniz toplamında yalnız $k = 0, 1, 2$ terimleri kalır.`,
          String.raw`Toplamı yazarız: $f^{(30)}(x) = \binom{30}{0} x^2 (\sin x)^{(30)} + \binom{30}{1}(2x)(\sin x)^{(29)} + \binom{30}{2}(2)(\sin x)^{(28)}$.`,
          String.raw`$\sin x$ türevlerini $n\frac{\pi}{2}$ faz kaymasıyla hesaplarız: $(\sin x)^{(28)} = \sin(x + 14\pi) = \sin x$, $(\sin x)^{(29)} = \sin\!\left(x + 14\pi + \frac{\pi}{2}\right) = \cos x$, $(\sin x)^{(30)} = \sin(x + 15\pi) = -\sin x$.`,
          String.raw`Binom katsayılarını ($\binom{30}{0}=1$, $\binom{30}{1}=30$, $\binom{30}{2}=\frac{30\cdot 29}{2}=435$) yerine koyarız: $f^{(30)}(x) = -x^2\sin x + 60x\cos x + 870\sin x$.`,
        ],
        finalAnswer: String.raw`$f^{(30)}(x) = -x^2\sin x + 60x\cos x + 870\sin x$`,
      },
      {
        id: 'ch3-t13-ex-03',
        title: 'Leibniz Formülü: $(e^x (x^2 + 3))^{(25)}$',
        problem: String.raw`$g(x) = e^x(x^2 + 3)$ fonksiyonu için $g^{(25)}(x)$ türevini Leibniz formülüyle bulunuz.`,
        steps: [
          String.raw`$u(x) = x^2 + 3$ ve $v(x) = e^x$ seçeriz. Her $m \ge 0$ için $v^{(m)}(x) = e^x$'tir; $u' = 2x$, $u'' = 2$ ve $k \ge 3$ için $u^{(k)} = 0$ olur.`,
          String.raw`Yalnız sıfır olmayan ilk üç terimi yazarız: $g^{(25)}(x) = \binom{25}{0}(x^2 + 3)e^x + \binom{25}{1}(2x)e^x + \binom{25}{2}(2)e^x$.`,
          String.raw`Katsayıları hesaplarız: $\binom{25}{0} = 1$, $\binom{25}{1} = 25$ ve $\binom{25}{2} = \frac{25\cdot 24}{2} = 300$.`,
          String.raw`Ortak $e^x$ parantezinde toplarız: $g^{(25)}(x) = e^x\big((x^2 + 3) + 50x + 600\big) = e^x(x^2 + 50x + 603)$.`,
        ],
        finalAnswer: String.raw`$g^{(25)}(x) = e^x(x^2 + 50x + 603)$`,
      },
      {
        id: 'ch3-t13-ex-04',
        title: 'Parametrik İkinci Türev ve Yanlış Formül Karşılaştırması',
        problem: String.raw`$\begin{cases} x = 4\cos t \\ y = 3\sin t \end{cases}$ elipsi için $\frac{d^2y}{dx^2}$ türevinin $t = \frac{\pi}{4}$ noktasındaki değerini bulunuz ve neden $\frac{\ddot{y}}{\ddot{x}}$ oranının yanlış sonuç verdiğini gösteriniz.`,
        steps: [
          String.raw`Birinci ve ikinci parametre türevlerini hesaplarız: $\dot{x} = -4\sin t$, $\ddot{x} = -4\cos t$; $\dot{y} = 3\cos t$, $\ddot{y} = -3\sin t$.`,
          String.raw`Doğru formülü uygularız: $\frac{d^2y}{dx^2} = \frac{\dot{x}\ddot{y} - \ddot{x}\dot{y}}{(\dot{x})^3} = \frac{(-4\sin t)(-3\sin t) - (-4\cos t)(3\cos t)}{(-4\sin t)^3} = \frac{12(\sin^2 t + \cos^2 t)}{-64\sin^3 t} = -\frac{3}{16\sin^3 t}$.`,
          String.raw`$t = \frac{\pi}{4}$ için $\sin\!\left(\frac{\pi}{4}\right) = \frac{\sqrt{2}}{2}$ ve $\sin^3\!\left(\frac{\pi}{4}\right) = \frac{2\sqrt{2}}{8} = \frac{\sqrt{2}}{4}$ olduğundan $y''\!\left(\frac{\pi}{4}\right) = -\frac{3}{16}\cdot\frac{4}{\sqrt{2}} = -\frac{3}{4\sqrt{2}} = -\frac{3\sqrt{2}}{8}$.`,
          String.raw`Karşılaştırma: Yanlış olan $\frac{\ddot{y}}{\ddot{x}} = \frac{-3\sin t}{-4\cos t} = \frac{3}{4}\tan t$ oranı $t = \frac{\pi}{4}$ noktasında $+\frac{3}{4}$ verir. Oysa elipsin birinci bölgedeki üst yayı aşağı büküldüğü (konkav olduğu) için $y''$ kesinlikle negatif olmalıdır; doğru formül bu işareti de değeri de yakalar.`,
        ],
        finalAnswer: String.raw`$\dfrac{d^2y}{dx^2}\bigg|_{t=\pi/4} = -\dfrac{3\sqrt{2}}{8}$`,
      },
      {
        id: 'ch3-t13-ex-05',
        title: 'Kapalı Fonksiyonda İkinci Türev',
        problem: String.raw`$x^3 + y^3 + 3xy + 3y^2 + 6x + 6y = 0$ bağıntısı ile tanımlanan $y = f(x)$ fonksiyonunun $x = 1$ noktasındaki ikinci türevini $y''(1)$ hesaplayınız.`,
        steps: [
          String.raw`Önce $x = 1$ için $y$ değerini buluruz: $1 + y^3 + 3y + 3y^2 + 6 + 6y = 0 \implies (y + 1)^3 + 6(y + 1) = 0 \implies (y + 1)\big[(y + 1)^2 + 6\big] = 0$. İkinci çarpan daima pozitif olduğundan tek reel kök $y = -1$'dir.`,
          String.raw`Eşitliğin $x$'e göre türevini alırız: $3x^2 + 3y^2 y' + 3y + 3xy' + 6yy' + 6 + 6y' = 0$. $3$ ile sadeleştirip $y'$ çekersek $y' = -\frac{x^2 + y + 2}{y^2 + x + 2y + 2}$.`,
          String.raw`$(x, y) = (1, -1)$ değerini koyarız: $y'(1) = -\frac{1 - 1 + 2}{1 + 1 - 2 + 2} = -\frac{2}{2} = -1$.`,
          String.raw`$y'$ kesrinin bölüm kuralıyla tekrar $x$'e göre türevini alırız: $y'' = -\frac{(2x + y')(y^2 + x + 2y + 2) - (2yy' + 1 + 2y')(x^2 + y + 2)}{(y^2 + x + 2y + 2)^2}$. Şimdi $x = 1$, $y = -1$, $y' = -1$ koyarsak $y''(1) = -\frac{(2 - 1)(2) - (2 + 1 - 2)(2)}{2^2} = -\frac{2 - 2}{4} = 0$.`,
        ],
        finalAnswer: String.raw`$y''(1) = 0$`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t13-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$f(x) = \ln(3x + 2)$ ($x > -\frac{2}{3}$) fonksiyonunun $n$. mertebeden türev formülünü ($n \ge 1$) bulunuz.`,
        hint: String.raw`İlk üç türevi yazıp her adımda zincir kuralından gelen $3$ çarpanına ve işaret değişimine dikkat edin.`,
        answer: String.raw`$f^{(n)}(x) = (-1)^{n-1}\dfrac{3^n (n-1)!}{(3x + 2)^n}$`,
        steps: [
          String.raw`$f'(x) = \frac{3}{3x+2} = 3(3x+2)^{-1}$, $f''(x) = -3^2(3x+2)^{-2}$, $f'''(x) = 2\cdot 3^3(3x+2)^{-3}$.`,
          String.raw`Örüntüyü genelleştirirsek işaret $(-1)^{n-1}$, faktöriyel $(n-1)!$, üs $3^n$ ve payda $(3x+2)^n$ olur.`,
          String.raw`Sonuç: $f^{(n)}(x) = (-1)^{n-1}\frac{3^n(n-1)!}{(3x+2)^n}$ ($n \ge 1$).`,
        ],
      },
      {
        id: 'ch3-t13-try-02',
        difficulty: 'Orta',
        prompt: String.raw`$f(x) = x\cos(2x)$ çarpımı için $20$. mertebeden $f^{(20)}(x)$ ifadesini Leibniz açılımıyla belirleyiniz.`,
        hint: String.raw`$u = x$ ve $v = \cos(2x)$ seçin; yalnızca $k = 0$ ve $k = 1$ terimleri sıfırdan farklıdır.`,
        answer: String.raw`$f^{(20)}(x) = 2^{20}(x\cos 2x + 10\sin 2x)$`,
        steps: [
          String.raw`$u = x$, $u' = 1$ ve $k \ge 2$ için $u^{(k)} = 0$ olduğundan $f^{(20)}(x) = \binom{20}{0}x\,(\cos 2x)^{(20)} + \binom{20}{1}(1)(\cos 2x)^{(19)}$.`,
          String.raw`Faz kaymasıyla: $(\cos 2x)^{(20)} = 2^{20}\cos(2x + 10\pi) = 2^{20}\cos 2x$ ve $(\cos 2x)^{(19)} = 2^{19}\cos\!\left(2x + 8\pi + \frac{3\pi}{2}\right) = 2^{19}\sin 2x$.`,
          String.raw`Yerine koyup sadeleştiririz: $f^{(20)}(x) = 2^{20}x\cos 2x + 20\cdot 2^{19}\sin 2x = 2^{20}(x\cos 2x + 10\sin 2x)$.`,
        ],
      },
      {
        id: 'ch3-t13-try-03',
        difficulty: 'Orta',
        prompt: String.raw`$\begin{cases} x = e^t \\ y = e^{-t} \end{cases}$ parametrik eğrisinde $\frac{dy}{dx}$ ve $\frac{d^2y}{dx^2}$ türevlerinin $t = 0$ noktasındaki değerlerini bulunuz.`,
        hint: String.raw`İkinci türev için $\frac{\dot{x}\ddot{y} - \ddot{x}\dot{y}}{(\dot{x})^3}$ formülünü kullanın; sonra $y = \frac{1}{x}$ ile cevabınızı kontrol edin.`,
        answer: String.raw`$y'(0) = -1, \quad y''(0) = 2$`,
        steps: [
          String.raw`Türevler: $\dot{x} = e^t$, $\ddot{x} = e^t$; $\dot{y} = -e^{-t}$, $\ddot{y} = e^{-t}$.`,
          String.raw`Birinci türev: $y' = \frac{-e^{-t}}{e^t} = -e^{-2t} \implies y'(0) = -1$.`,
          String.raw`İkinci türev: $y'' = \frac{e^t(e^{-t}) - e^t(-e^{-t})}{(e^t)^3} = \frac{1 + 1}{e^{3t}} = 2e^{-3t} \implies y''(0) = 2$.`,
        ],
      },
      {
        id: 'ch3-t13-try-04',
        difficulty: 'İleri',
        prompt: String.raw`Leibniz formülünü kullanarak $f(x) = x^4 \ln x$ ($x > 0$) fonksiyonunun $5$. türevini hesaplayıp en sade biçimde gösteriniz.`,
        hint: String.raw`$u = x^4$ ve $v = \ln x$ seçin; $(\ln x)^{(m)} = (-1)^{m-1}\frac{(m-1)!}{x^m}$ formülünü $m = 1, 2, 3, 4, 5$ için kullanın.`,
        answer: String.raw`$f^{(5)}(x) = \dfrac{24}{x} = \dfrac{4!}{x}$`,
        steps: [
          String.raw`$u = x^4$, $u' = 4x^3$, $u'' = 12x^2$, $u''' = 24x$, $u^{(4)} = 24$ ve $u^{(5)} = 0$ olduğundan $k = 0, 1, 2, 3, 4$ terimleri yazılır.`,
          String.raw`$(\ln x)^{(5)} = \frac{24}{x^5}$, $(\ln x)^{(4)} = -\frac{6}{x^4}$, $(\ln x)''' = \frac{2}{x^3}$, $(\ln x)'' = -\frac{1}{x^2}$, $(\ln x)' = \frac{1}{x}$.`,
          String.raw`Binom katsayılarıyla ($1, 5, 10, 10, 5$) çarparsak: $f^{(5)}(x) = \frac{1\cdot 24}{x} + \frac{5\cdot 4(-6)}{x} + \frac{10\cdot 12(2)}{x} + \frac{10\cdot 24(-1)}{x} + \frac{5\cdot 24(1)}{x}$.`,
          String.raw`Payları toplarız: $24 - 120 + 240 - 240 + 120 = 24$, yani $f^{(5)}(x) = \frac{24}{x} = \frac{4!}{x}$.`,
        ],
      },
    ],
  },
];
