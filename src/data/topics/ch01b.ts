import type { TopicContent } from '../../types/curriculum';

export const CH01B_TOPICS: TopicContent[] = [
  {
    id: 'ch1-t5',
    chapterId: 'ch1',
    number: '1.5',
    title: 'Ters Trigonometrik Fonksiyonlar',
    shortSummary:
      'Tanım ve görüntü aralığı kısıtlamaları, arcsin, arccos, arctan, arccot ve özdeşlikler.',
    pdfPages: 'Kitap s. 63–68',
    blocks: [
      {
        type: 'heading',
        text: 'Trigonometrik Fonksiyonların Tersleri Neden Doğrudan Yoktur?',
      },
      {
        type: 'paragraph',
        text: String.raw`Bir fonksiyonun tersinin tanımlanabilmesi için birebir ve örten olması gerekir. Geometrik olarak bu, herhangi bir yatay doğrunun grafiği en çok bir noktada kesmesi (yatay doğru testi) demektir. Oysa $\sin x$, $\cos x$, $\tan x$ ve $\cot x$ fonksiyonları periyodiktir: örneğin $\sin x = \frac{1}{2}$ denkleminin $\frac{\pi}{6}$, $\frac{5\pi}{6}$, $\frac{13\pi}{6}$, $-\frac{7\pi}{6}$ gibi sonsuz sayıda çözümü vardır.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Dolayısıyla bu fonksiyonlar tüm tanım kümeleri üzerinde birebir değildir. Ters fonksiyon tanımlayabilmek için her birini görüntü kümesinin tamamını bir kez ve yalnızca bir kez tarayan en doğal, orijine yakın ve sürekli bir aralığa (esas değer aralığına) kısıtlarız.`,
      },
      {
        type: 'heading',
        text: 'Esas Dallar: arcsin, arccos, arctan ve arccot',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Ters Trigonometrik Fonksiyonların Tanımı',
        body: [
          String.raw`Aşağıdaki kısıtlanmış fonksiyonlar birebir ve örtendir; tersleri sırasıyla arcsinüs, arkkosinüs, arktanjant ve arkkotanjant olarak adlandırılır. Her bir ters fonksiyonun grafiği, kısıtlanmış esas fonksiyon grafiğinin $y = x$ doğrusuna göre simetriğidir.`,
          String.raw`Mustafa Balcı ve klasik Türk analiz kaynaklarında $\operatorname{arccot}$ için görüntü aralığı $(0, \pi)$ olarak alınır.`,
        ],
        latex: String.raw`\begin{aligned}
y = \arcsin x &\iff \sin y = x \quad \text{ve} \quad y \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right], \; x \in [-1, 1] \\
y = \arccos x &\iff \cos y = x \quad \text{ve} \quad y \in [0, \pi], \; x \in [-1, 1] \\
y = \arctan x &\iff \tan y = x \quad \text{ve} \quad y \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right), \; x \in \mathbb{R} \\
y = \operatorname{arccot} x &\iff \cot y = x \quad \text{ve} \quad y \in (0, \pi), \; x \in \mathbb{R}
\end{aligned}`,
      },
      {
        type: 'table',
        headers: ['Fonksiyon', 'Tanım Kümesi', 'Görüntü Kümesi', 'Monotonluk', 'Simetri / Negatif Giriş'],
        rows: [
          [
            String.raw`$\arcsin x$`,
            String.raw`$[-1, 1]$`,
            String.raw`$\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$`,
            'Kesin artan',
            String.raw`$\arcsin(-x) = -\arcsin x$ (tek)`,
          ],
          [
            String.raw`$\arccos x$`,
            String.raw`$[-1, 1]$`,
            String.raw`$[0, \pi]$`,
            'Kesin azalan',
            String.raw`$\arccos(-x) = \pi - \arccos x$`,
          ],
          [
            String.raw`$\arctan x$`,
            String.raw`$\mathbb{R}$`,
            String.raw`$\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$`,
            'Kesin artan',
            String.raw`$\arctan(-x) = -\arctan x$ (tek)`,
          ],
          [
            String.raw`$\operatorname{arccot} x$`,
            String.raw`$\mathbb{R}$`,
            String.raw`$(0, \pi)$`,
            'Kesin azalan',
            String.raw`$\operatorname{arccot}(-x) = \pi - \operatorname{arccot} x$`,
          ],
        ],
        caption: 'Dört temel ters trigonometrik fonksiyonun tanım, görüntü ve temel davranış özeti.',
      },
      {
        type: 'paragraph',
        text: String.raw`Burada sezgisel bir kontrol yapmak çok işe yarar: pozitif bir sayı için $\arcsin$, $\arccos$, $\arctan$ ve $\operatorname{arccot}$ değerlerinin tamamı birinci bölgededir ($\left[0, \frac{\pi}{2}\right]$). Negatif bir giriş geldiğinde ise $\arcsin$ ve $\arctan$ dördüncü bölgeye ($\left[-\frac{\pi}{2}, 0\right)$), $\arccos$ ve $\operatorname{arccot}$ ise ikinci bölgeye ($\left(\frac{\pi}{2}, \pi\right]$) gider.`,
      },
      {
        type: 'heading',
        text: 'En Büyük Tuzak: Bileşke İfadelerde İptal Kuralı',
      },
      {
        type: 'paragraph',
        text: String.raw`Dışarıda trigonometrik fonksiyon, içeride ters fonksiyon olduğunda içerideki değer her zaman doğru bölgeden üretildiği için sadeleştirme koşulsuz çalışır:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\sin(\arcsin x) &= x \quad (\forall x \in [-1, 1]), &
\cos(\arccos x) &= x \quad (\forall x \in [-1, 1]) \\
\tan(\arctan x) &= x \quad (\forall x \in \mathbb{R}), &
\cot(\operatorname{arccot} x) &= x \quad (\forall x \in \mathbb{R})
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Dikkat: arcsin(sin x) = x Her Zaman Doğru Değildir',
        body: [
          String.raw`Dışarıda ters fonksiyon olduğunda sonuç mutlaka esas görüntü aralığına düşmek zorundadır. Bu nedenle $\arcsin(\sin x) = x$ eşitliği yalnızca $x \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ için geçerlidir.`,
          String.raw`Örneğin $x = \frac{5\pi}{6}$ için $\sin\frac{5\pi}{6} = \frac{1}{2}$ olduğundan $\arcsin\left(\sin\frac{5\pi}{6}\right) = \arcsin\frac{1}{2} = \frac{\pi}{6} \neq \frac{5\pi}{6}$ bulunur.`,
        ],
        latex: String.raw`\begin{aligned}
\arcsin(\sin x) = x &\iff x \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right] \\
\arccos(\cos x) = x &\iff x \in [0, \pi] \\
\arctan(\tan x) = x &\iff x \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right) \\
\operatorname{arccot}(\cot x) = x &\iff x \in (0, \pi)
\end{aligned}`,
      },
      {
        type: 'heading',
        text: 'Tümler Açı Özdeşlikleri ve Dik Üçgen Yöntemi',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Ters Trigonometrik Tümler Özdeşlikler',
        body: [
          String.raw`İspat için $u = \arcsin x$ diyelim. O zaman $\sin u = x$ ve $u \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ olur. Buradan $\cos\left(\frac{\pi}{2} - u\right) = \sin u = x$ yazılır. Ayrıca $0 \le \frac{\pi}{2} - u \le \pi$ sağlandığından $\arccos$ tanımı gereği $\frac{\pi}{2} - u = \arccos x$, yani $\arcsin x + \arccos x = \frac{\pi}{2}$ elde edilir. İkinci özdeşlik de aynı yolla kanıtlanır.`,
        ],
        latex: String.raw`\begin{aligned}
\arcsin x + \arccos x &= \frac{\pi}{2}, \qquad x \in [-1, 1] \\
\arctan x + \operatorname{arccot} x &= \frac{\pi}{2}, \qquad x \in \mathbb{R}
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`$\sin(\arccos x)$ veya $\cos(\arctan x)$ gibi karma ifadeleri hesaplarken ters ifadeye $\theta$ adını vermek en güvenilir yöntemdir. Önce $\theta$'nın hangi bölgede olduğuna karar verilir, ardından Pisagor özdeşliği (veya dik üçgen) kullanılarak işaretli sonuç bulunur.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Karma İfadelerde Dört Adım',
        body: [
          String.raw`1. İçteki ters trigonometrik ifadeye $\theta$ deyin ve esas aralığını yazın.`,
          String.raw`2. $\theta$ aralığına bakarak aranan trigonometrik değerin işaretini belirleyin.`,
          String.raw`3. $\sin^2\theta + \cos^2\theta = 1$ veya $1 + \tan^2\theta = \sec^2\theta$ özdeşliğiyle (ya da dik üçgenle) büyüklüğü hesaplayın.`,
          String.raw`4. Bulunan işaretle büyüklüğü birleştirin; mutlak değer gerekiyorsa özellikle koruyun.`,
        ],
        latex: String.raw`\sin(\arccos x) = \sqrt{1 - x^2}, \quad \cos(\arcsin x) = \sqrt{1 - x^2} \quad (x \in [-1, 1])`,
      },
      {
        type: 'heading',
        text: 'Gösterim Notu: Ters Fonksiyon ve Çarpımsal Ters',
      },
      {
        type: 'paragraph',
        text: String.raw`Bazı kaynaklar $\arcsin x$ yerine $\sin^{-1} x$ gösterimini kullanır. Bu gösterim kesinlikle $\frac{1}{\sin x} = \csc x$ anlamına gelmez; çarpımsal ters $(\sin x)^{-1}$ ile bileşke ters $\sin^{-1} x$ birbirinden tamamen farklıdır. Karışıklığı önlemek için bu rehberde $\arcsin, \arccos, \arctan, \operatorname{arccot}$ yazımını tercih ediyoruz.`,
      },
      {
        type: 'formula',
        latex: String.raw`\sin(\arctan x) = \frac{x}{\sqrt{1 + x^2}}, \qquad \cos(\arctan x) = \frac{1}{\sqrt{1 + x^2}} \qquad (\forall x \in \mathbb{R})`,
        caption: String.raw`$\theta = \arctan x \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ için $\cos\theta > 0$ olduğundan paydada mutlak değere gerek kalmaz.`,
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t5-ex1',
        title: 'Esas Değerler ve Bileşke Tuzağı',
        problem: String.raw`$\arcsin\!\left(-\frac{\sqrt{3}}{2}\right) + \arccos\!\left(-\frac{\sqrt{2}}{2}\right) + \operatorname{arccot}\!\left(-\frac{1}{\sqrt{3}}\right) + \arcsin\!\left(\sin\frac{5\pi}{6}\right)$ ifadesinin değerini bulunuz.`,
        steps: [
          String.raw`1. Esas değer tanımıyla $\arcsin\!\left(-\frac{\sqrt{3}}{2}\right)$: $\sin u = -\frac{\sqrt{3}}{2}$ ve $u \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ koşulunu sağlayan tek açı $u = -\frac{\pi}{3}$ olur.`,
          String.raw`2. $\arccos\!\left(-\frac{\sqrt{2}}{2}\right)$: negatif giriş kuralıyla $\pi - \arccos\frac{\sqrt{2}}{2} = \pi - \frac{\pi}{4} = \frac{3\pi}{4}$ bulunur.`,
          String.raw`3. $\operatorname{arccot}\!\left(-\frac{1}{\sqrt{3}}\right)$: $\cot w = -\frac{1}{\sqrt{3}}$ ve $w \in (0, \pi)$ koşuluyla $\pi - \operatorname{arccot}\frac{1}{\sqrt{3}} = \pi - \frac{\pi}{3} = \frac{2\pi}{3}$ elde edilir.`,
          String.raw`4. $\arcsin\!\left(\sin\frac{5\pi}{6}\right)$: $\frac{5\pi}{6} \notin \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ olduğu için doğrudan sadeleşmez. Önce $\sin\frac{5\pi}{6} = \sin\left(\pi - \frac{\pi}{6}\right) = \sin\frac{\pi}{6} = \frac{1}{2}$ yazılır. Ardından $\arcsin\frac{1}{2} = \frac{\pi}{6}$ bulunur.`,
          String.raw`5. Ortak payda $12$ alınarak toplanır: $-\frac{4\pi}{12} + \frac{9\pi}{12} + \frac{8\pi}{12} + \frac{2\pi}{12} = \frac{15\pi}{12} = \frac{5\pi}{4}$.`,
        ],
        finalAnswer: String.raw`$\frac{5\pi}{4}$`,
      },
      {
        id: 'ch1-t5-ex2',
        title: 'Karma Trigonometrik-Ters Trigonometrik Sadeleştirme',
        problem: String.raw`$x \in (-1, 1)$ için $\tan(\arcsin x)$ ve $x \in \mathbb{R}$ için $\cos(2\arctan x)$ ifadelerini cebirsel olarak yazınız.`,
        steps: [
          String.raw`1. İlk ifade için $\theta = \arcsin x$ diyelim. O zaman $\sin\theta = x$ ve $\theta \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ olur.`,
          String.raw`2. Bu açık aralıkta $\cos\theta > 0$ olduğundan Pisagor özdeşliği $\cos\theta = +\sqrt{1 - \sin^2\theta} = \sqrt{1 - x^2}$ verir.`,
          String.raw`3. Tanjant tanımıyla $\tan(\arcsin x) = \frac{\sin\theta}{\cos\theta} = \frac{x}{\sqrt{1 - x^2}}$ elde edilir.`,
          String.raw`4. İkinci ifade için $\varphi = \arctan x$ diyelim. Böylece $\tan\varphi = x$ ve $\varphi \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ olduğundan $\cos\varphi > 0$ olur.`,
          String.raw`5. $1 + \tan^2\varphi = \frac{1}{\cos^2\varphi}$ özdeşliğinden $\cos^2\varphi = \frac{1}{1 + x^2}$ bulunur.`,
          String.raw`6. Çift açı formülüyle $\cos(2\varphi) = 2\cos^2\varphi - 1 = \frac{2}{1 + x^2} - 1 = \frac{1 - x^2}{1 + x^2}$ elde edilir.`,
        ],
        finalAnswer: String.raw`$\tan(\arcsin x) = \frac{x}{\sqrt{1 - x^2}}, \quad \cos(2\arctan x) = \frac{1 - x^2}{1 + x^2}$`,
      },
      {
        id: 'ch1-t5-ex3',
        title: 'Klasik Toplam Özdeşliği: arctan(1/2) + arctan(1/3)',
        problem: String.raw`$\arctan\frac{1}{2} + \arctan\frac{1}{3} = \frac{\pi}{4}$ eşitliğini bölge kontrolü yaparak ispatlayınız.`,
        steps: [
          String.raw`1. $\alpha = \arctan\frac{1}{2}$ ve $\beta = \arctan\frac{1}{3}$ diyelim. Böylece $\tan\alpha = \frac{1}{2}$ ve $\tan\beta = \frac{1}{3}$ olur.`,
          String.raw`2. Tanjant toplam formülünü uygulayalım: $\tan(\alpha + \beta) = \frac{\tan\alpha + \tan\beta}{1 - \tan\alpha\tan\beta} = \frac{\frac{1}{2} + \frac{1}{3}}{1 - \frac{1}{2}\cdot\frac{1}{3}} = \frac{\frac{5}{6}}{\frac{5}{6}} = 1$.`,
          String.raw`3. Yalnızca $\tan(\alpha + \beta) = 1$ bilgisi yetmez; $\alpha + \beta$'nın hangi aralıkta olduğunu belirlemeliyiz. $\tan$ fonksiyonu $\left(0, \frac{\pi}{2}\right)$ üzerinde artan olduğundan $0 < \frac{1}{3} < \frac{1}{2} < 1 = \tan\frac{\pi}{4}$ eşitsizliği $0 < \beta < \alpha < \frac{\pi}{4}$ verir.`,
          String.raw`4. Taraf tarafa toplandığında $0 < \alpha + \beta < \frac{\pi}{2}$ elde edilir.`,
          String.raw`5. $\left(0, \frac{\pi}{2}\right)$ aralığında tanjantı $1$ olan tek açı $\frac{\pi}{4}$ olduğundan $\alpha + \beta = \frac{\pi}{4}$ kanıtlanmış olur.`,
        ],
        finalAnswer: String.raw`$\arctan\frac{1}{2} + \arctan\frac{1}{3} = \frac{\pi}{4}$`,
      },
      {
        id: 'ch1-t5-ex4',
        title: 'Ters Trigonometrik Bileşke Fonksiyonun Tanım Kümesi',
        problem: String.raw`$f(x) = \arcsin\!\left(\frac{2x - 1}{3}\right) + \arccos(x^2 - 1)$ fonksiyonunun en geniş tanım kümesini bulunuz.`,
        steps: [
          String.raw`1. Toplam fonksiyonun tanımlı olması için her iki terimin de ayrı ayrı tanımlı olması gerekir.`,
          String.raw`2. Birinci terim için $\arcsin$ tanım kümesi gereği $-1 \le \frac{2x - 1}{3} \le 1 \implies -3 \le 2x - 1 \le 3 \implies -2 \le 2x \le 4 \implies -1 \le x \le 2$.`,
          String.raw`3. İkinci terim için $\arccos$ tanım kümesi gereği $-1 \le x^2 - 1 \le 1 \implies 0 \le x^2 \le 2$.`,
          String.raw`4. $x^2 \ge 0$ her reel sayı için doğrudur; $x^2 \le 2$ ise $|x| \le \sqrt{2}$, yani $-\sqrt{2} \le x \le \sqrt{2}$ verir.`,
          String.raw`5. İki aralığın kesişimi alınır: $[-1, 2] \cap [-\sqrt{2}, \sqrt{2}]$. Çünkü $-\sqrt{2} \approx -1.41 < -1$ ve $\sqrt{2} \approx 1.41 < 2$ olduğundan kesişim $[-1, \sqrt{2}]$ bulunur.`,
        ],
        finalAnswer: String.raw`$[-1, \sqrt{2}]$`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t5-try1',
        difficulty: 'Temel',
        prompt: String.raw`$\arcsin\!\left(\sin\frac{7\pi}{6}\right) + \arctan\!\left(\tan\frac{3\pi}{4}\right)$ ifadesinin değerini hesaplayınız.`,
        hint: String.raw`Önce içteki $\sin\frac{7\pi}{6}$ ve $\tan\frac{3\pi}{4}$ değerlerini hesaplayıp ardından esas aralıklara dönün.`,
        answer: String.raw`$-\frac{5\pi}{12}$`,
        steps: [
          String.raw`$\sin\frac{7\pi}{6} = -\frac{1}{2}$ olduğundan $\arcsin\!\left(-\frac{1}{2}\right) = -\frac{\pi}{6}$ (çünkü $-\frac{\pi}{6} \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$).`,
          String.raw`$\tan\frac{3\pi}{4} = -1$ olduğundan $\arctan(-1) = -\frac{\pi}{4}$ (çünkü $-\frac{\pi}{4} \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$).`,
          String.raw`Toplam: $-\frac{\pi}{6} - \frac{\pi}{4} = -\frac{2\pi + 3\pi}{12} = -\frac{5\pi}{12}$.`,
        ],
      },
      {
        id: 'ch1-t5-try2',
        difficulty: 'Orta',
        prompt: String.raw`$\sin\!\left(\arccos\!\left(-\frac{3}{5}\right) + \arcsin\!\left(\frac{5}{13}\right)\right)$ ifadesinin tam değerini bulunuz.`,
        hint: String.raw`$\alpha = \arccos(-3/5)$ ve $\beta = \arcsin(5/13)$ deyip $\sin(\alpha+\beta)$ toplam formülünü uygulayın.`,
        answer: String.raw`$\frac{33}{65}$`,
        steps: [
          String.raw`$\alpha = \arccos\!\left(-\frac{3}{5}\right) \in \left(\frac{\pi}{2}, \pi\right)$ olduğundan $\cos\alpha = -\frac{3}{5}$ ve $\sin\alpha = +\sqrt{1 - \frac{9}{25}} = \frac{4}{5}$.`,
          String.raw`$\beta = \arcsin\!\left(\frac{5}{13}\right) \in \left(0, \frac{\pi}{2}\right)$ olduğundan $\sin\beta = \frac{5}{13}$ ve $\cos\beta = +\sqrt{1 - \frac{25}{169}} = \frac{12}{13}$.`,
          String.raw`Sinüs toplam formülü: $\sin(\alpha+\beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta = \frac{4}{5}\cdot\frac{12}{13} + \left(-\frac{3}{5}\right)\cdot\frac{5}{13} = \frac{48 - 15}{65} = \frac{33}{65}$.`,
        ],
      },
      {
        id: 'ch1-t5-try3',
        difficulty: 'Orta',
        prompt: String.raw`$f(x) = \sqrt{\arccos\!\left(\frac{x - 1}{2}\right) - \frac{\pi}{3}}$ fonksiyonunun en geniş tanım kümesini bulunuz.`,
        hint: String.raw`Hem $\arccos$ içini $[-1, 1]$ aralığında tutun hem de $\arccos$ fonksiyonunun azalan olduğuna dikkat edin.`,
        answer: String.raw`$[-1, 2]$`,
        steps: [
          String.raw`$\arccos$ tanımı gereği $-1 \le \frac{x - 1}{2} \le 1 \implies -2 \le x - 1 \le 2 \implies -1 \le x \le 3$.`,
          String.raw`Karekök tanımı gereği $\arccos\!\left(\frac{x - 1}{2}\right) \ge \frac{\pi}{3}$.`,
          String.raw`$\cos$ fonksiyonu $[0, \pi]$ üzerinde kesin azalan olduğundan eşitsizlik yön değiştirir: $\frac{x - 1}{2} \le \cos\frac{\pi}{3} = \frac{1}{2} \implies x - 1 \le 1 \implies x \le 2$.`,
          String.raw`İki koşulun kesişimi: $[-1, 3] \cap (-\infty, 2] = [-1, 2]$.`,
        ],
      },
      {
        id: 'ch1-t5-try4',
        difficulty: 'İleri',
        prompt: String.raw`$\arctan(2) + \arctan(3) = \frac{3\pi}{4}$ eşitliğini ispatlayınız (neden $-\frac{\pi}{4}$ çıkmadığını özellikle açıklayınız).`,
        hint: String.raw`$\tan(\alpha+\beta) = -1$ bulduktan sonra $\alpha$ ve $\beta$'nın $\frac{\pi}{4}$ ile $\frac{\pi}{2}$ arasında olduğunu kullanın.`,
        answer: String.raw`$\frac{3\pi}{4}$`,
        steps: [
          String.raw`$\alpha = \arctan(2)$ ve $\beta = \arctan(3)$ diyelim. Tanjant toplam formülü: $\tan(\alpha + \beta) = \frac{2 + 3}{1 - 2\cdot 3} = \frac{5}{-5} = -1$.`,
          String.raw`$\tan(\alpha+\beta) = -1$ sonucu $\alpha + \beta = -\frac{\pi}{4} + k\pi$ ($k \in \mathbb{Z}$) demektir; $k$ değerini açı aralığı belirler.`,
          String.raw`$\tan\frac{\pi}{4} = 1 < 2 < 3$ olduğundan artanlık gereği $\frac{\pi}{4} < \alpha < \frac{\pi}{2}$ ve $\frac{\pi}{4} < \beta < \frac{\pi}{2}$ olur.`,
          String.raw`Taraf tarafa toplayınca $\frac{\pi}{2} < \alpha + \beta < \pi$ elde edilir. Bu aralıkta tanjantı $-1$ olan tek açı $k = 1$ için $\alpha + \beta = \frac{3\pi}{4}$ olur.`,
        ],
      },
    ],
  },
  {
    id: 'ch1-t6',
    chapterId: 'ch1',
    number: '1.6',
    title: 'Üstel ve Logaritmik Fonksiyonlar',
    shortSummary:
      'a^x ve e^x eğrileri, logaritma kuralları, taban değiştirme ve y = x simetrisi.',
    pdfPages: 'Kitap s. 69–73',
    blocks: [
      {
        type: 'heading',
        text: 'Üstel Fonksiyon ve Tabanın Önemi',
      },
      {
        type: 'paragraph',
        text: String.raw`Değişkenin tabanda değil üste bulunduğu $f(x) = a^x$ ifadeleri üstel büyümeyi ve üstel azalmayı modeller. Burada $a > 0$ ve $a \neq 1$ şartları keyfi değildir: $a < 0$ olsaydı $(-2)^{1/2} = \sqrt{-2}$ gibi reel olmayan değerler çıkardı; $a = 0$ olsaydı $0^{-1}$ tanımsız olurdu; $a = 1$ ise sabit $f(x) = 1$ fonksiyonunu verip terslenemezdi.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Üstel Fonksiyon ve Euler Sayısı e',
        body: [
          String.raw`$a \in (0, 1) \cup (1, +\infty)$ olmak üzere $f: \mathbb{R} \to (0, +\infty)$, $f(x) = a^x$ fonksiyonuna $a$ tabanlı üstel fonksiyon denir. Her üstel fonksiyon $(0, 1)$ noktasından geçer ve $y = 0$ doğrusu yatay asimptotudur.`,
          String.raw`Analizde en doğal taban, değeri yaklaşık $e \approx 2.7182818\dots$ olan irrasyonel $e$ sayısıdır; $f(x) = e^x$ fonksiyonuna doğal üstel fonksiyon denir.`,
        ],
        latex: String.raw`f(x) = a^x \quad (a > 0, \; a \neq 1), \qquad f(\mathbb{R}) = (0, +\infty)`,
      },
      {
        type: 'heading',
        text: 'Ters Fonksiyon Olarak Logaritma ve y = x Simetrisi',
      },
      {
        type: 'paragraph',
        text: String.raw`$a > 1$ iken $a^x$ kesin artan, $0 < a < 1$ iken kesin azalan olduğundan her iki durumda da $\mathbb{R} \to (0, +\infty)$ birebir ve örtendir. Dolayısıyla tersi vardır. $a^x$ fonksiyonunun tersine $a$ tabanlı logaritma fonksiyonu denir ve $\log_a x$ ile gösterilir. $e$ tabanlı logaritma $\ln x$ (doğal logaritma), $10$ tabanlı logaritma ise genellikle $\log x$ (bayağı logaritma) biçiminde yazılır.`,
      },
      {
        type: 'diagram',
        diagramId: 'exp-ln-symmetry',
        caption: String.raw`$y = e^x$ ve tersi $y = \ln x$ grafiklerinin $y = x$ doğrusuna göre simetrisi: $(0,1) \leftrightarrow (1,0)$ ve yatay asimptot $y=0 \leftrightarrow$ düşey asimptot $x=0$.`,
      },
      {
        type: 'table',
        headers: ['Özellik', String.raw`$a^x$ ($a > 1$)`, String.raw`$a^x$ ($0 < a < 1$)`, String.raw`$\log_a x$ ($a > 1$)`, String.raw`$\log_a x$ ($0 < a < 1$)`],
        rows: [
          ['Tanım Kümesi', String.raw`$\mathbb{R}$`, String.raw`$\mathbb{R}$`, String.raw`$(0, +\infty)$`, String.raw`$(0, +\infty)$`],
          ['Görüntü Kümesi', String.raw`$(0, +\infty)$`, String.raw`$(0, +\infty)$`, String.raw`$\mathbb{R}$`, String.raw`$\mathbb{R}$`],
          ['Monotonluk', 'Kesin artan', 'Kesin azalan', 'Kesin artan', 'Kesin azalan'],
          ['Asimptot', String.raw`$y = 0$ (yatay)`, String.raw`$y = 0$ (yatay)`, String.raw`$x = 0$ (düşey)`, String.raw`$x = 0$ (düşey)`],
          ['Sabit Nokta', String.raw`$(0, 1)$`, String.raw`$(0, 1)$`, String.raw`$(1, 0)$`, String.raw`$(1, 0)$`],
        ],
        caption: String.raw`Taban $1$'den büyük veya küçük olduğunda üstel ve logaritmik fonksiyonların davranış karşılaştırması.`,
      },
      {
        type: 'heading',
        text: 'Logaritma Kurallarının Üs Kurallarından Türetilmesi',
      },
      {
        type: 'paragraph',
        text: String.raw`Logaritma kurallarını ezberlemek yerine üs kurallarının doğrudan tercümesi olarak görmek en kalıcı yoldur. Aşağıda $a > 0$, $a \neq 1$, $x > 0$ ve $y > 0$ kabul edelim:`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Temel Logaritma Özellikleri ve Adım Adım İspatları',
        body: [
          String.raw`1. $a^0 = 1 \implies \log_a 1 = 0$ ve $a^1 = a \implies \log_a a = 1$.`,
          String.raw`2. Çarpım kuralı: $u = \log_a x$ ve $v = \log_a y$ dersek $a^u = x$ ve $a^v = y$ olur. Çarptığımızda $xy = a^u a^v = a^{u+v}$ elde edilir; logaritma tanımına dönünce $\log_a(xy) = u + v = \log_a x + \log_a y$ bulunur.`,
          String.raw`3. Bölüm kuralı: Aynı kabullerle $\frac{x}{y} = \frac{a^u}{a^v} = a^{u-v}$ olduğundan $\log_a\left(\frac{x}{y}\right) = u - v = \log_a x - \log_a y$.`,
          String.raw`4. Kuvvet kuralı: $u = \log_a x \implies a^u = x$. Her iki tarafın $k$. reel kuvvetini alırsak $x^k = (a^u)^k = a^{ku}$ bulunur; buradan $\log_a(x^k) = ku = k\log_a x$.`,
        ],
        latex: String.raw`\begin{aligned}
\log_a(xy) &= \log_a x + \log_a y \\
\log_a\!\left(\frac{x}{y}\right) &= \log_a x - \log_a y \\
\log_a(x^k) &= k\log_a x \quad (k \in \mathbb{R}) \\
a^{\log_a x} &= x, \qquad \log_a(a^t) = t \quad (t \in \mathbb{R})
\end{aligned}`,
      },
      {
        type: 'heading',
        text: 'Taban Değiştirme Formülü',
      },
      {
        type: 'paragraph',
        text: String.raw`Farklı tabanlı logaritmaları aynı tabanda (örneğin hesaplama veya türev için $e$ tabanında) buluşturmak gerekir. $a, c > 0$, $a, c \neq 1$ ve $b > 0$ için $u = \log_a b$ ve $v = \log_c a$ diyelim. Tanım gereği $a^u = b$ ve $c^v = a$ olur. İkinci eşitliği birincide yerine yazarsak $(c^v)^u = c^{uv} = b$ elde edilir. Bu da $\log_c b = u \cdot v = \log_a b \cdot \log_c a$ demektir. $\log_c a \neq 0$ (çünkü $a \neq 1$) olduğundan her iki tarafı bölerek taban değiştirme formülüne ulaşırız.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\log_a b &= \frac{\log_c b}{\log_c a} \qquad (\text{genel taban değiştirme}) \\
\log_a b &= \frac{1}{\log_b a} \qquad (c = b \text{ seçilirse, } b \neq 1) \\
\log_{a^n}(b^m) &= \frac{m}{n}\log_a b \qquad (n \neq 0, \; b > 0)
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Sık Yapılan Üç Hata',
        body: [
          String.raw`1. Toplamın logaritması ayrılmaz: $\log_a(x + y) \neq \log_a x + \log_a y$.`,
          String.raw`2. Çift kuvveti dışarı alırken işaret kaybına dikkat: $\ln(x^2) = 2\ln|x|$ ($x \neq 0$). Yalnız $x > 0$ biliniyorsa $2\ln x$ yazılabilir.`,
          String.raw`3. Logaritmik denklem çözerken bulunan her aday kök, sadeleştirme öncesi orijinal denklemin tanım kümesinde ($> 0$ ve taban $> 0, \neq 1$) mutlaka kontrol edilmelidir.`,
        ],
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Üstel ve Logaritmik Eşitsizliklerde Yön Kuralı',
        body: [
          String.raw`Taban $a > 1$ ise fonksiyonlar artandır; eşitsizlik yönü korunur: $a^u < a^v \iff u < v$ ve $\log_a u < \log_a v \iff 0 < u < v$.`,
          String.raw`Taban $0 < a < 1$ ise fonksiyonlar azalandır; eşitsizlik yönü ters döner: $a^u < a^v \iff u > v$ ve $\log_a u < \log_a v \iff u > v > 0$.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t6-ex1',
        title: 'Taban Değiştirme ve Sadeleştirme',
        problem: String.raw`$\log_8 4 + \log_{1/3}\!\left(\frac{1}{9}\right) - \log_4 32$ ve $\log_2 3 \cdot \log_3 5 \cdot \log_5 8$ ifadelerini hesaplayınız.`,
        steps: [
          String.raw`1. $\log_8 4 = \log_{2^3}(2^2) = \frac{2}{3}\log_2 2 = \frac{2}{3}$.`,
          String.raw`2. $\log_{1/3}\!\left(\frac{1}{9}\right) = \log_{3^{-1}}(3^{-2}) = \frac{-2}{-1}\log_3 3 = 2$.`,
          String.raw`3. $\log_4 32 = \log_{2^2}(2^5) = \frac{5}{2}\log_2 2 = \frac{5}{2}$.`,
          String.raw`4. İlk ifade: $\frac{2}{3} + 2 - \frac{5}{2} = \frac{4 + 12 - 15}{6} = \frac{1}{6}$.`,
          String.raw`5. İkinci ifadede tüm terimleri $e$ tabanına çevirelim: $\frac{\ln 3}{\ln 2} \cdot \frac{\ln 5}{\ln 3} \cdot \frac{\ln 8}{\ln 5} = \frac{\ln 8}{\ln 2} = \log_2 8 = 3$.`,
        ],
        finalAnswer: String.raw`$\frac{1}{6} \quad \text{ve} \quad 3$`,
      },
      {
        id: 'ch1-t6-ex2',
        title: 'Yabancı Kök Kontrollü Logaritmik Denklem',
        problem: String.raw`$\ln(x - 1) + \ln(x - 4) = \ln(2x - 2)$ denklemini çözünüz.`,
        steps: [
          String.raw`1. Önce tanım kümesini yazalım: $x - 1 > 0$, $x - 4 > 0$ ve $2x - 2 > 0$. Kesişim $x > 4$ koşulunu verir.`,
          String.raw`2. Sol tarafta çarpım kuralını uygulayalım: $\ln[(x - 1)(x - 4)] = \ln(2x - 2)$.`,
          String.raw`3. Doğal logaritma birebir olduğundan içler eşittir: $(x - 1)(x - 4) = 2(x - 1)$.`,
          String.raw`4. Hepsini sol tarafa toplayıp ortak çarpan parantezine alalım (kök kaybetmemek için $x-1$'e bölmeyelim): $(x - 1)(x - 4 - 2) = 0 \implies (x - 1)(x - 6) = 0$.`,
          String.raw`5. Aday kökler $x = 1$ ve $x = 6$'dır. Tanım koşulu $x > 4$ olduğundan $x = 1$ yabancı köktür ve elenir; $x = 6$ geçerlidir.`,
          String.raw`6. Kontrol: $\ln(5) + \ln(2) = \ln(10) = \ln(2\cdot 6 - 2)$. Doğru.`,
        ],
        finalAnswer: String.raw`$x = 6$`,
      },
      {
        id: 'ch1-t6-ex3',
        title: 'İkinci Dereceden Denkleme İndirgenen Üstel Denklem',
        problem: String.raw`$e^{2x} - 5e^x + 6 = 0$ ve $2^{2x+1} - 9 \cdot 2^x + 4 = 0$ denklemlerini çözünüz.`,
        steps: [
          String.raw`1. İlk denklemde $t = e^x$ ($t > 0$) dönüşümü yapalım: $t^2 - 5t + 6 = 0 \implies (t - 2)(t - 3) = 0$.`,
          String.raw`2. Her iki kök pozitif olduğundan $e^x = 2 \implies x = \ln 2$ ve $e^x = 3 \implies x = \ln 3$ bulunur.`,
          String.raw`3. İkinci denklemde $2^{2x+1} = 2 \cdot (2^x)^2$ yazıp $u = 2^x$ ($u > 0$) diyelim: $2u^2 - 9u + 4 = 0$.`,
          String.raw`4. Çarpanlara ayırma: $(2u - 1)(u - 4) = 0 \implies u = \frac{1}{2}$ veya $u = 4$.`,
          String.raw`5. Geri dönüş: $2^x = \frac{1}{2} = 2^{-1} \implies x = -1$ ve $2^x = 4 = 2^2 \implies x = 2$.`,
        ],
        finalAnswer: String.raw`$\{\ln 2, \ln 3\} \quad \text{ve} \quad \{-1, 2\}$`,
      },
      {
        id: 'ch1-t6-ex4',
        title: 'Mustafa Balcı Tipi Logaritmik Fonksiyon Özdeşliği',
        problem: String.raw`$f(x) = \ln\!\left(\frac{1 - x}{1 + x}\right)$ fonksiyonunun tanım kümesini bulunuz ve $a, b \in (-1, 1)$ için $f(a) + f(b) = f\!\left(\frac{a + b}{1 + ab}\right)$ eşitliğini gösteriniz.`,
        steps: [
          String.raw`1. Tanım kümesi için $\frac{1 - x}{1 + x} > 0$ olmalıdır. Pay ve payda kökleri $1$ ve $-1$'dir; işaret tablosundan $-1 < x < 1$, yani $(-1, 1)$ elde edilir.`,
          String.raw`2. Önce $\frac{a+b}{1+ab}$ değerinin $(-1, 1)$ içinde kaldığını kontrol edelim: $a, b \in (-1, 1)$ için $(1-a)(1-b) > 0 \implies 1 + ab > a + b$ ve $(1+a)(1+b) > 0 \implies 1 + ab > -(a + b)$. Ayrıca $1 + ab > 0$ olduğundan $-1 < \frac{a+b}{1+ab} < 1$ garantidir.`,
          String.raw`3. Logaritmanın çarpım kuralıyla: $f(a) + f(b) = \ln\!\left(\frac{1 - a}{1 + a} \cdot \frac{1 - b}{1 + b}\right) = \ln\!\left(\frac{1 - (a + b) + ab}{1 + (a + b) + ab}\right)$.`,
          String.raw`4. Kesrin pay ve paydasını $1 + ab > 0$ ile bölersek: $\ln\!\left(\frac{1 - \frac{a + b}{1 + ab}}{1 + \frac{a + b}{1 + ab}}\right) = f\!\left(\frac{a + b}{1 + ab}\right)$.`,
        ],
        finalAnswer: String.raw`$D_f = (-1, 1) \quad \text{ve} \quad f(a) + f(b) = f\!\left(\frac{a + b}{1 + ab}\right)$`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t6-try1',
        difficulty: 'Temel',
        prompt: String.raw`$\log_3(2x - 1) = 2$ denklemini çözünüz ve $9^{\log_3 5}$ ifadesinin değerini bulunuz.`,
        hint: String.raw`Logaritmayı üssel biçime çevirin; ikinci ifade için $9 = 3^2$ yazın.`,
        answer: String.raw`$x = 5 \quad \text{ve} \quad 25$`,
        steps: [
          String.raw`$\log_3(2x - 1) = 2 \iff 2x - 1 = 3^2 = 9 \implies 2x = 10 \implies x = 5$. Kontrol: $2(5)-1 = 9 > 0$, doğru.`,
          String.raw`$9^{\log_3 5} = (3^2)^{\log_3 5} = (3^{\log_3 5})^2 = 5^2 = 25$.`,
        ],
      },
      {
        id: 'ch1-t6-try2',
        difficulty: 'Orta',
        prompt: String.raw`$f(x) = \sqrt{\log_{1/2}(x - 3)}$ fonksiyonunun en geniş tanım kümesini bulunuz.`,
        hint: String.raw`Karekök içi $\ge 0$ ve taban $\frac{1}{2} \in (0, 1)$ olduğu için eşitsizliğin yön değiştirmesine dikkat edin.`,
        answer: String.raw`$(3, 4]$`,
        steps: [
          String.raw`Logaritma tanımı: $x - 3 > 0 \implies x > 3$.`,
          String.raw`Karekök tanımı: $\log_{1/2}(x - 3) \ge 0 = \log_{1/2} 1$.`,
          String.raw`Taban $\frac{1}{2} < 1$ olduğundan eşitsizlik yön değiştirir: $x - 3 \le 1 \implies x \le 4$.`,
          String.raw`Kesişim: $(3, +\infty) \cap (-\infty, 4] = (3, 4]$.`,
        ],
      },
      {
        id: 'ch1-t6-try3',
        difficulty: 'Orta',
        prompt: String.raw`$\log_2(x + 2) + \log_2(x - 1) = 2$ denklemini çözünüz.`,
        hint: String.raw`Önce $x > 1$ şartını not alın, sonra çarpım kuralını uygulayın.`,
        answer: String.raw`$x = 2$`,
        steps: [
          String.raw`Tanım kümesi: $x + 2 > 0$ ve $x - 1 > 0 \implies x > 1$.`,
          String.raw`Çarpım kuralıyla: $\log_2[(x + 2)(x - 1)] = 2 \implies (x + 2)(x - 1) = 2^2 = 4$.`,
          String.raw`Düzenleyelim: $x^2 + x - 2 = 4 \implies x^2 + x - 6 = 0 \implies (x + 3)(x - 2) = 0$.`,
          String.raw`Adaylar $x = -3$ ve $x = 2$'dir. $x > 1$ koşulu nedeniyle $x = -3$ elenir; tek çözüm $x = 2$.`,
        ],
      },
      {
        id: 'ch1-t6-try4',
        difficulty: 'İleri',
        prompt: String.raw`$\log_2 3$ sayısının irrasyonel olduğunu olmayana ergi (çelişki) yöntemiyle ispatlayınız.`,
        hint: String.raw`$\log_2 3 = \frac{m}{n}$ ($m, n \in \mathbb{Z}^+$) varsayıp üssel biçime geçin ve iki tarafın tek-çiftliğini karşılaştırın.`,
        answer: String.raw`Çelişki: $2^m$ çift, $3^n$ tektir.`,
        steps: [
          String.raw`$\log_2 3 > \log_2 1 = 0$ olduğundan rasyonel olduğunu varsayarsak $\log_2 3 = \frac{m}{n}$ biçiminde yazılabilir; burada $m, n$ pozitif tam sayılardır.`,
          String.raw`Logaritma tanımına göre $2^{m/n} = 3$ bulunur.`,
          String.raw`Her iki tarafın $n$. kuvvetini alalım: $2^m = 3^n$.`,
          String.raw`$m \ge 1$ olduğu için sol taraf $2^m$ daima çift bir tam sayıdır; $n \ge 1$ olduğu için sağ taraf $3^n$ daima tek bir tam sayıdır.`,
          String.raw`Bir çift sayı bir tek sayıya eşit olamayacağından çelişki elde edilir. O halde $\log_2 3$ irrasyoneldir.`,
        ],
      },
    ],
  },
  {
    id: 'ch1-t7',
    chapterId: 'ch1',
    number: '1.7',
    title: 'Hiperbolik Fonksiyonlar ve Tersleri',
    shortSummary:
      'sinh, cosh, tanh tanımları, özdeşlikleri ve ters hiperboliklerin logaritmik ifadeleri.',
    pdfPages: 'Kitap s. 73–80',
    blocks: [
      {
        type: 'heading',
        text: String.raw`Doğuş Fikri: $e^x$ Fonksiyonunu Çift ve Tek Parçalarına Ayırmak`,
      },
      {
        type: 'paragraph',
        text: String.raw`Mustafa Balcı'nın da izlediği en temiz yaklaşım şudur: her $f(x)$ fonksiyonu benzersiz bir şekilde bir çift ve bir tek fonksiyonun toplamı olarak yazılabilir. Bunu $f(x) = e^x$ fonksiyonuna uyguladığımızda ortaya doğal olarak hiperbolik kosinüs ($\cosh$) ve hiperbolik sinüs ($\sinh$) çıkar:`,
      },
      {
        type: 'formula',
        latex: String.raw`e^x = \underbrace{\frac{e^x + e^{-x}}{2}}_{\cosh x \text{ (çift)}} + \underbrace{\frac{e^x - e^{-x}}{2}}_{\sinh x \text{ (tek)}}`,
        caption: String.raw`Aynı şekilde $e^{-x} = \cosh x - \sinh x$ elde edilir. Gerçek hayatta iki uçtan asılı türdeş bir zincir veya kablonun aldığı sarkıt (katener) eğrisi $y = a\cosh(x/a)$ denklemiyle verilir.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Altı Hiperbolik Fonksiyonun Tanımı',
        body: [
          String.raw`Diğer dört hiperbolik fonksiyon trigonometrideki oranların birebir benzeri olarak tanımlanır. Bazı Türkçe kaynaklarda (Mustafa Balcı dahil) $\sinh, \cosh, \tanh, \coth$ yerine kısaca $\operatorname{sh}, \operatorname{ch}, \operatorname{th}, \operatorname{cth}$ gösterimi de kullanılır.`,
        ],
        latex: String.raw`\begin{aligned}
\sinh x &= \frac{e^x - e^{-x}}{2}, & \cosh x &= \frac{e^x + e^{-x}}{2} \\
\tanh x &= \frac{\sinh x}{\cosh x} = \frac{e^x - e^{-x}}{e^x + e^{-x}}, & \coth x &= \frac{\cosh x}{\sinh x} = \frac{e^x + e^{-x}}{e^x - e^{-x}} \quad (x \neq 0) \\
\operatorname{sech} x &= \frac{1}{\cosh x} = \frac{2}{e^x + e^{-x}}, & \operatorname{csch} x &= \frac{1}{\sinh x} = \frac{2}{e^x - e^{-x}} \quad (x \neq 0)
\end{aligned}`,
      },
      {
        type: 'table',
        headers: ['Fonksiyon', 'Tanım Kümesi', 'Görüntü Kümesi', 'Parite', 'Davranış'],
        rows: [
          [String.raw`$\sinh x$`, String.raw`$\mathbb{R}$`, String.raw`$\mathbb{R}$`, 'Tek', String.raw`$\mathbb{R}$'de kesin artan`],
          [String.raw`$\cosh x$`, String.raw`$\mathbb{R}$`, String.raw`$[1, +\infty)$`, 'Çift', String.raw`$[0, \infty)$'da artan, $(-\infty, 0]$'da azalan`],
          [String.raw`$\tanh x$`, String.raw`$\mathbb{R}$`, String.raw`$(-1, 1)$`, 'Tek', String.raw`$\mathbb{R}$'de artan; $y = \pm 1$ asimptot`],
          [String.raw`$\coth x$`, String.raw`$\mathbb{R}\setminus\{0\}$`, String.raw`$(-\infty, -1) \cup (1, +\infty)$`, 'Tek', String.raw`$(-\infty, 0)$ ve $(0, \infty)$'da azalan`],
          [String.raw`$\operatorname{sech} x$`, String.raw`$\mathbb{R}$`, String.raw`$(0, 1]$`, 'Çift', String.raw`$[0, \infty)$'da azalan; $y = 0$ asimptot`],
          [String.raw`$\operatorname{csch} x$`, String.raw`$\mathbb{R}\setminus\{0\}$`, String.raw`$\mathbb{R}\setminus\{0\}$`, 'Tek', String.raw`$(-\infty, 0)$ ve $(0, \infty)$'da azalan`],
        ],
        caption: 'Hiperbolik fonksiyonların tanım-görüntü kümeleri, tek-çift olma durumları ve monotonlukları.',
      },
      {
        type: 'heading',
        text: 'Temel Özdeşlik: cosh²x - sinh²x = 1 ve Birim Hiperbol Benzetmesi',
      },
      {
        type: 'paragraph',
        text: String.raw`$(\cos t, \sin t)$ noktası $\cos^2 t + \sin^2 t = 1$ eşitliğiyle $x^2 + y^2 = 1$ birim çemberini tarar. Benzer şekilde $(\cosh t, \sinh t)$ noktası için kareler farkını hesaplayalım:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\cosh^2 x - \sinh^2 x &= \left(\frac{e^x + e^{-x}}{2}\right)^2 - \left(\frac{e^x - e^{-x}}{2}\right)^2 \\
&= \frac{(e^{2x} + 2 + e^{-2x}) - (e^{2x} - 2 + e^{-2x})}{4} = \frac{4}{4} = 1
\end{aligned}`,
        caption: String.raw`Aynı sonuç $(e^x)(e^{-x}) = (\cosh x + \sinh x)(\cosh x - \sinh x) = 1$ çarpımından da tek satırda çıkar. $\cosh x \ge 1$ olduğundan $(\cosh x, \sinh x)$ noktası $x^2 - y^2 = 1$ birim hiperbolünün sağ kolunu tarar; "hiperbolik" ismi buradan gelir.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Başlıca Hiperbolik Özdeşlikler',
        body: [
          String.raw`Ana özdeşliği $\cosh^2 x$ ve $\sinh^2 x$'e bölerek iki yardımcı özdeşliği, $e^{x+y}$ çarpanını açarak da toplam-fark ve iki kat açı formüllerini elde ederiz.`,
          String.raw`Pratik bir hatırlatma (Osborn kuralı): trigonometrik bir özdeşlikte iki $\sin$ çarpanının geldiği her terimin işaretini ters çevirirseniz karşılık gelen hiperbolik özdeşliği elde edersiniz.`,
        ],
        latex: String.raw`\begin{aligned}
1 - \tanh^2 x &= \operatorname{sech}^2 x, & \coth^2 x - 1 &= \operatorname{csch}^2 x \\
\sinh(x \pm y) &= \sinh x\cosh y \pm \cosh x\sinh y \\
\cosh(x \pm y) &= \cosh x\cosh y \pm \sinh x\sinh y \\
\sinh(2x) &= 2\sinh x\cosh x, & \cosh(2x) &= \cosh^2 x + \sinh^2 x \\
\cosh^2 x &= \frac{\cosh(2x) + 1}{2}, & \sinh^2 x &= \frac{\cosh(2x) - 1}{2}
\end{aligned}`,
      },
      {
        type: 'heading',
        text: 'Ters Hiperbolik Fonksiyonlar ve Logaritmik Formüllerin Tam Türetilmesi',
      },
      {
        type: 'paragraph',
        text: String.raw`$\sinh$ ve $\tanh$ tüm $\mathbb{R}$ üzerinde kesin artan olduklarından doğrudan terslenebilirler. Buna karşın $\cosh$ ve $\operatorname{sech}$ çift fonksiyon oldukları için $[0, +\infty)$ aralığına kısıtlanırlar. Hiperbolik fonksiyonlar $e^x$ cinsinden tanımlandığı için tersleri de $\ln$ cinsinden kapalı olarak ifade edilebilir. Aşağıda üç temel formülü adım adım türetelim.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: '1) arcsinh x Formülünün Türetilmesi (Her x ∈ ℝ için)',
        body: [
          String.raw`$y = \operatorname{arcsinh} x \iff x = \sinh y = \frac{e^y - e^{-y}}{2}$ yazalım.`,
          String.raw`Her iki tarafı $2e^y$ ile çarpıp tek tarafta toplarsak $e^{2y} - 2xe^y - 1 = 0$ elde edilir. Bu $t = e^y$ için ikinci dereceden bir denklemdir.`,
          String.raw`Diskriminant formülüyle $e^y = \frac{2x \pm \sqrt{4x^2 + 4}}{2} = x \pm \sqrt{x^2 + 1}$ bulunur.`,
          String.raw`Her reel $x$ için $\sqrt{x^2 + 1} > |x| \ge x$ olduğundan $x - \sqrt{x^2 + 1} < 0$ negatiftir; oysa $e^y > 0$ olmalıdır. Negatif kökü eleriz ve doğal logaritma alırız.`,
        ],
        latex: String.raw`\operatorname{arcsinh} x = \ln\!\left(x + \sqrt{x^2 + 1}\right) \qquad (\forall x \in \mathbb{R})`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: '2) arccosh x Formülünün Türetilmesi (x ≥ 1 için)',
        body: [
          String.raw`$\cosh: [0, +\infty) \to [1, +\infty)$ kısıtlaması altında $y = \operatorname{arccosh} x \iff x = \frac{e^y + e^{-y}}{2}$ ve $y \ge 0$ yazılır.`,
          String.raw`$2e^y$ ile çarpınca $e^{2y} - 2xe^y + 1 = 0$ çıkar. İkinci dereceden formül: $e^y = x \pm \sqrt{x^2 - 1}$ ($x \ge 1$).`,
          String.raw`İki kökün çarpımı $(x + \sqrt{x^2 - 1})(x - \sqrt{x^2 - 1}) = 1$ olduğundan büyük kök $\ge 1$, küçük kök $\in (0, 1]$ aralığındadır.`,
          String.raw`Kısıtlama $y \ge 0 \iff e^y \ge 1$ gerektirdiğinden artı işaretli kök seçilir.`,
        ],
        latex: String.raw`\operatorname{arccosh} x = \ln\!\left(x + \sqrt{x^2 - 1}\right) \qquad (x \ge 1)`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: '3) arctanh x Formülünün Türetilmesi (|x| < 1 için)',
        body: [
          String.raw`$y = \operatorname{arctanh} x \iff x = \tanh y = \frac{e^y - e^{-y}}{e^y + e^{-y}}$ ($|x| < 1$).`,
          String.raw`Pay ve paydayı $e^y$ ile çarpalım: $x = \frac{e^{2y} - 1}{e^{2y} + 1}$. İçler-dışlar çarpımı: $x e^{2y} + x = e^{2y} - 1$.`,
          String.raw`$e^{2y}$ terimlerini sağa alalım: $1 + x = e^{2y}(1 - x) \implies e^{2y} = \frac{1 + x}{1 - x}$.`,
          String.raw`$|x| < 1$ olduğu için $\frac{1+x}{1-x} > 0$ kesin pozitiftir. Her iki tarafın $\ln$'i alınıp $2$'ye bölünür.`,
        ],
        latex: String.raw`\operatorname{arctanh} x = \frac{1}{2}\ln\!\left(\frac{1 + x}{1 - x}\right) \qquad (|x| < 1)`,
      },
      {
        type: 'table',
        headers: ['Ters Fonksiyon', 'Tanım Kümesi', 'Görüntü Kümesi', 'Logaritmik İfade'],
        rows: [
          [String.raw`$\operatorname{arcsinh} x$`, String.raw`$\mathbb{R}$`, String.raw`$\mathbb{R}$`, String.raw`$\ln\!\left(x + \sqrt{x^2 + 1}\right)$`],
          [String.raw`$\operatorname{arccosh} x$`, String.raw`$[1, +\infty)$`, String.raw`$[0, +\infty)$`, String.raw`$\ln\!\left(x + \sqrt{x^2 - 1}\right)$`],
          [String.raw`$\operatorname{arctanh} x$`, String.raw`$(-1, 1)$`, String.raw`$\mathbb{R}$`, String.raw`$\frac{1}{2}\ln\!\left(\frac{1 + x}{1 - x}\right)$`],
          [String.raw`$\operatorname{arccoth} x$`, String.raw`$(1, +\infty)$*`, String.raw`$(0, +\infty)$*`, String.raw`$\frac{1}{2}\ln\!\left(\frac{x + 1}{x - 1}\right)$`],
          [String.raw`$\operatorname{arcsech} x$`, String.raw`$(0, 1]$`, String.raw`$[0, +\infty)$`, String.raw`$\ln\!\left(\frac{1 + \sqrt{1 - x^2}}{x}\right)$`],
          [String.raw`$\operatorname{arccsch} x$`, String.raw`$(0, +\infty)$*`, String.raw`$(0, +\infty)$*`, String.raw`$\ln\!\left(\frac{1}{x} + \frac{\sqrt{1 + x^2}}{|x|}\right)$`],
        ],
        caption: String.raw`*Mustafa Balcı (s. 75–76) $\coth$ ve $\operatorname{csch}$'i $(0, +\infty)$ üzerinde kısıtlar; aslında verilen logaritmik formüller $\operatorname{arccoth}$ için $|x| > 1$ ve $\operatorname{arccsch}$ için $x \neq 0$ olduğunda da geçerlidir.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Gösterim Notu',
        body: [
          String.raw`Uluslararası kaynaklarda $\operatorname{arcsinh} x$ yerine sıklıkla $\sinh^{-1} x$, bazı Avrupa ve Türk kaynaklarında ise $\operatorname{argsinh} x$ veya $\operatorname{argsh} x$ kullanılır. "arg" öneki alan (area) anlamına gelir; çünkü birim hiperbol üzerinde t parametresi bir alan ölçüsüdür.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t7-ex1',
        title: 'Bir Hiperbolik Değerden Diğer Beşini Bulma',
        problem: String.raw`$\sinh x = -\frac{3}{4}$ olduğuna göre diğer beş hiperbolik fonksiyonun tam değerlerini bulunuz.`,
        steps: [
          String.raw`1. Temel özdeşlik: $\cosh^2 x - \sinh^2 x = 1 \implies \cosh^2 x = 1 + \left(-\frac{3}{4}\right)^2 = 1 + \frac{9}{16} = \frac{25}{16}$.`,
          String.raw`2. Her reel $x$ için $\cosh x = \frac{e^x + e^{-x}}{2} \ge 1 > 0$ olduğundan işaret belirsizliği yoktur: $\cosh x = +\frac{5}{4}$.`,
          String.raw`3. $\tanh x = \frac{\sinh x}{\cosh x} = \frac{-3/4}{5/4} = -\frac{3}{5}$.`,
          String.raw`4. $\coth x = \frac{1}{\tanh x} = -\frac{5}{3}$.`,
          String.raw`5. $\operatorname{sech} x = \frac{1}{\cosh x} = \frac{4}{5}$ ve $\operatorname{csch} x = \frac{1}{\sinh x} = -\frac{4}{3}$.`,
        ],
        finalAnswer: String.raw`$\cosh x = \frac{5}{4},\; \tanh x = -\frac{3}{5},\; \coth x = -\frac{5}{3},\; \operatorname{sech} x = \frac{4}{5},\; \operatorname{csch} x = -\frac{4}{3}$`,
      },
      {
        id: 'ch1-t7-ex2',
        title: 'Toplam ve İki Kat Açı Özdeşliklerinin İspatı',
        problem: String.raw`Tanımdan hareketle $\cosh(x + y) = \cosh x\cosh y + \sinh x\sinh y$ özdeşliğini ispatlayınız ve buradan $\cosh(2x) = 2\cosh^2 x - 1$ eşitliğini türetiniz.`,
        steps: [
          String.raw`1. Sağ tarafı üstel tanımlarla açalım: $\cosh x\cosh y = \frac{(e^x + e^{-x})(e^y + e^{-y})}{4} = \frac{e^{x+y} + e^{x-y} + e^{-x+y} + e^{-x-y}}{4}$.`,
          String.raw`2. Benzer şekilde $\sinh x\sinh y = \frac{(e^x - e^{-x})(e^y - e^{-y})}{4} = \frac{e^{x+y} - e^{x-y} - e^{-x+y} + e^{-x-y}}{4}$.`,
          String.raw`3. İki ifadeyi topladığımızda $e^{x-y}$ ve $e^{-x+y}$ terimleri sadeleşir: $\frac{2e^{x+y} + 2e^{-(x+y)}}{4} = \frac{e^{x+y} + e^{-(x+y)}}{2} = \cosh(x + y)$.`,
          String.raw`4. Bu özdeşlikte $y = x$ yazarsak $\cosh(2x) = \cosh^2 x + \sinh^2 x$ elde edilir.`,
          String.raw`5. $\sinh^2 x = \cosh^2 x - 1$ yerine konduğunda $\cosh(2x) = 2\cosh^2 x - 1$ bulunur.`,
        ],
        finalAnswer: String.raw`$\cosh(x+y) = \cosh x\cosh y + \sinh x\sinh y, \quad \cosh(2x) = 2\cosh^2 x - 1$`,
      },
      {
        id: 'ch1-t7-ex3',
        title: 'Hiperbolik İfadeleri Sadeleştirme ve Denklem Çözme',
        problem: String.raw`$(\cosh x + \sinh x)^4$ ifadesini üstel biçimde yazınız ve $2\cosh x - \sinh x = 2$ denklemini çözünüz.`,
        steps: [
          String.raw`1. $\cosh x + \sinh x = \frac{e^x + e^{-x}}{2} + \frac{e^x - e^{-x}}{2} = e^x$ olduğundan $(\cosh x + \sinh x)^4 = (e^x)^4 = e^{4x}$ bulunur.`,
          String.raw`2. Denklemde üstel tanımları yazalım: $2\cdot\frac{e^x + e^{-x}}{2} - \frac{e^x - e^{-x}}{2} = 2 \implies \frac{e^x + 3e^{-x}}{2} = 2$.`,
          String.raw`3. İkiyle çarpıp $e^x$ ile genişletelim: $e^{2x} - 4e^x + 3 = 0$.`,
          String.raw`4. Çarpanlara ayırma: $(e^x - 1)(e^x - 3) = 0 \implies e^x = 1$ veya $e^x = 3$.`,
          String.raw`5. Her iki kök pozitif olduğundan $x = 0$ veya $x = \ln 3$ elde edilir.`,
        ],
        finalAnswer: String.raw`$e^{4x} \quad \text{ve} \quad x \in \{0, \ln 3\}$`,
      },
      {
        id: 'ch1-t7-ex4',
        title: 'arccoth Formülünün İspatı ve Ters Hiperbolik Hesaplama',
        problem: String.raw`$x > 1$ için $\operatorname{arccoth} x = \frac{1}{2}\ln\!\left(\frac{x + 1}{x - 1}\right)$ formülünü türetiniz ve $\operatorname{arcsinh}(1) + \operatorname{arccosh}(2)$ değerini tek bir logaritma içinde yazınız.`,
        steps: [
          String.raw`1. $y = \operatorname{arccoth} x \iff x = \coth y = \frac{e^y + e^{-y}}{e^y - e^{-y}} = \frac{e^{2y} + 1}{e^{2y} - 1}$.`,
          String.raw`2. İçler-dışlar çarpımı: $xe^{2y} - x = e^{2y} + 1 \implies e^{2y}(x - 1) = x + 1 \implies e^{2y} = \frac{x + 1}{x - 1}$.`,
          String.raw`3. $x > 1$ olduğu için pay ve payda pozitiftir; doğal logaritma alınıp $2$'ye bölündüğünde $y = \frac{1}{2}\ln\!\left(\frac{x + 1}{x - 1}\right)$ bulunur.`,
          String.raw`4. $\operatorname{arcsinh}(1) = \ln(1 + \sqrt{1^2 + 1}) = \ln(1 + \sqrt{2})$ ve $\operatorname{arccosh}(2) = \ln(2 + \sqrt{2^2 - 1}) = \ln(2 + \sqrt{3})$.`,
          String.raw`5. Logaritma çarpım kuralıyla: $\operatorname{arcsinh}(1) + \operatorname{arccosh}(2) = \ln\!\left[(1 + \sqrt{2})(2 + \sqrt{3})\right]$.`,
        ],
        finalAnswer: String.raw`$\ln\!\left[(1 + \sqrt{2})(2 + \sqrt{3})\right]$`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t7-try1',
        difficulty: 'Temel',
        prompt: String.raw`$\cosh(\ln 3)$ ve $\tanh(\ln 2)$ ifadelerini rasyonel sayı olarak hesaplayınız.`,
        hint: String.raw`$e^{\ln 3} = 3$ ve $e^{-\ln 3} = \frac{1}{3}$ eşitliklerini doğrudan tanımda kullanın.`,
        answer: String.raw`$\frac{5}{3} \quad \text{ve} \quad \frac{3}{5}$`,
        steps: [
          String.raw`$\cosh(\ln 3) = \frac{e^{\ln 3} + e^{-\ln 3}}{2} = \frac{3 + \frac{1}{3}}{2} = \frac{\frac{10}{3}}{2} = \frac{5}{3}$.`,
          String.raw`$\tanh(\ln 2) = \frac{e^{\ln 2} - e^{-\ln 2}}{e^{\ln 2} + e^{-\ln 2}} = \frac{2 - \frac{1}{2}}{2 + \frac{1}{2}} = \frac{\frac{3}{2}}{\frac{5}{2}} = \frac{3}{5}$.`,
        ],
      },
      {
        id: 'ch1-t7-try2',
        difficulty: 'Orta',
        prompt: String.raw`$\ln(\cosh x + \sinh x) + \ln(\cosh x - \sinh x)$ ve $(\cosh x - \sinh x)^3$ ifadelerini en sade biçimde yazınız.`,
        hint: String.raw`$\cosh x + \sinh x = e^x$ ve $\cosh x - \sinh x = e^{-x}$ eşitliklerini kullanın.`,
        answer: String.raw`$0 \quad \text{ve} \quad e^{-3x}$`,
        steps: [
          String.raw`İlk ifade: $\ln(e^x) + \ln(e^{-x}) = x + (-x) = 0$ (ya da $\ln(\cosh^2 x - \sinh^2 x) = \ln 1 = 0$).`,
          String.raw`İkinci ifade: $(\cosh x - \sinh x)^3 = (e^{-x})^3 = e^{-3x}$.`,
        ],
      },
      {
        id: 'ch1-t7-try3',
        difficulty: 'Orta',
        prompt: String.raw`Üstel tanımları kullanarak $\sinh(x - y) = \sinh x\cosh y - \cosh x\sinh y$ özdeşliğini ispatlayınız.`,
        hint: String.raw`Sağ taraftaki çarpımları $e^{\pm x \pm y}$ terimleri halinde açın ve sadeleştirin.`,
        answer: String.raw`$\sinh(x - y) = \frac{e^{x-y} - e^{-(x-y)}}{2}$`,
        steps: [
          String.raw`$\sinh x\cosh y = \frac{(e^x - e^{-x})(e^y + e^{-y})}{4} = \frac{e^{x+y} + e^{x-y} - e^{-x+y} - e^{-x-y}}{4}$.`,
          String.raw`$\cosh x\sinh y = \frac{(e^x + e^{-x})(e^y - e^{-y})}{4} = \frac{e^{x+y} - e^{x-y} + e^{-x+y} - e^{-x-y}}{4}$.`,
          String.raw`Fark alındığında $e^{x+y}$ ve $e^{-x-y}$ gider: $\frac{2e^{x-y} - 2e^{-(x-y)}}{4} = \frac{e^{x-y} - e^{-(x-y)}}{2} = \sinh(x - y)$.`,
        ],
      },
      {
        id: 'ch1-t7-try4',
        difficulty: 'İleri',
        prompt: String.raw`$-\frac{\pi}{2} < \theta < \frac{\pi}{2}$ olmak üzere $\sinh x = \tan\theta$ ise $\cosh x = \sec\theta$, $\tanh x = \sin\theta$ ve $\operatorname{sech} x = \cos\theta$ eşitliklerini gösteriniz.`,
        hint: String.raw`$\cosh^2 x = 1 + \sinh^2 x$ ile başlayın ve verilen $\theta$ aralığında $\cos\theta > 0$ olduğuna dikkat edin.`,
        answer: String.raw`$\cosh x = \sec\theta,\; \tanh x = \sin\theta,\; \operatorname{sech} x = \cos\theta$`,
        steps: [
          String.raw`$\cosh^2 x = 1 + \sinh^2 x = 1 + \tan^2\theta = \sec^2\theta$.`,
          String.raw`$\cosh x > 0$ ve $-\frac{\pi}{2} < \theta < \frac{\pi}{2}$ aralığında $\cos\theta > 0 \implies \sec\theta > 0$ olduğundan karekök pozitif alınır: $\cosh x = \sec\theta$.`,
          String.raw`$\tanh x = \frac{\sinh x}{\cosh x} = \frac{\tan\theta}{\sec\theta} = \frac{\sin\theta / \cos\theta}{1 / \cos\theta} = \sin\theta$.`,
          String.raw`$\operatorname{sech} x = \frac{1}{\cosh x} = \frac{1}{\sec\theta} = \cos\theta$.`,
        ],
      },
    ],
  },
];
