import type { TopicContent } from '../../../types/curriculum';

export const CH02_TOPICS_EN: TopicContent[] = [
  {
    id: 'ch2-t1',
    chapterId: 'ch2',
    number: '2.1',
    title: 'The Limit Concept and Limit Theorems',
    shortSummary: 'Epsilon-delta definition, limit laws, 0/0 and infinity forms, squeeze theorem, and the e limit.',
    pdfPages: 'Book pp. 81–85, 87–92, 94–96',
    blocks: [
      { type: 'heading', text: '1. From Numeric Intuition to a Rigorous Definition' },
      {
        type: 'paragraph',
        text: String.raw`Evaluating a function directly at $x = a$ is not always possible: the denominator may vanish, or the function may simply be undefined at $a$. A limit asks a different question: not "what happens at $x = a$?" but "what single value does $f(x)$ approach as $x$ gets arbitrarily close to $a$ from both sides?"`,
      },
      {
        type: 'paragraph',
        text: String.raw`Consider $f(x) = \frac{x^2 - 1}{x - 1}$. At $x = 1$, direct substitution produces $\frac{0}{0}$, so $f(1)$ is undefined. Yet whenever $x \ne 1$, canceling $(x - 1)$ yields $f(x) = x + 1$. The table below tracks $f(x)$ as $x$ closes in on $1$:`,
      },
      {
        type: 'table',
        caption: String.raw`Values of $f(x) = \frac{x^2 - 1}{x - 1}$ near $x = 1$`,
        headers: ['$x$ (from left)', '$f(x)$', '$x$ (from right)', '$f(x)$'],
        rows: [
          ['$0.9$', '$1.9$', '$1.1$', '$2.1$'],
          ['$0.99$', '$1.99$', '$1.01$', '$2.01$'],
          ['$0.999$', '$1.999$', '$1.001$', '$2.001$'],
          ['$0.9999$', '$1.9999$', '$1.0001$', '$2.0001$'],
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`Even though $f(1)$ does not exist, $f(x)$ gets arbitrarily close to $2$ as $x$ approaches $1$. The Cauchy-Weierstrass $\varepsilon$-$\delta$ (epsilon-delta) definition turns this intuition into airtight logic.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: String.raw`The $\varepsilon$-$\delta$ Definition of a Limit`,
        body: [
          String.raw`Let $f$ be defined on an open interval containing $a$, except possibly at $a$ itself. We say that the limit of $f(x)$ as $x$ approaches $a$ is $L$ if:`,
          String.raw`For every $\varepsilon > 0$, there exists a $\delta > 0$ such that whenever $0 < |x - a| < \delta$, we have $|f(x) - L| < \varepsilon$.`,
        ],
        latex: String.raw`\lim_{x \to a} f(x) = L \iff \forall \varepsilon > 0,\ \exists \delta > 0,\ \forall x:\ 0 < |x - a| < \delta \implies |f(x) - L| < \varepsilon`,
      },
      {
        type: 'list',
        items: [
          String.raw`$\forall \varepsilon > 0$: "No matter how tight a vertical error tolerance you challenge us with." Order matters: $\varepsilon$ is fixed first.`,
          String.raw`$\exists \delta > 0$: "We can respond with a sufficiently narrow horizontal radius (usually depending on $\varepsilon$)."`,
          String.raw`$0 < |x - a| < \delta$: The right inequality traps $x$ inside $(a - \delta, a + \delta)$. The left inequality $0 < |x - a|$ deliberately excludes $x = a$, which is why whether $f(a)$ is defined or equals $L$ has no effect on the limit.`,
          String.raw`$|f(x) - L| < \varepsilon$: Every $x$ in that punctured neighborhood lands inside the horizontal strip $(L - \varepsilon, L + \varepsilon)$.`,
        ],
      },
      {
        type: 'diagram',
        diagramId: 'epsilon-delta-box',
        caption: String.raw`Choosing the horizontal $\delta$ window to keep the graph inside the prescribed $\varepsilon$ strip, while excluding $x = a$.`,
      },
      { type: 'heading', text: '2. Explicit Delta Construction: Linear and Quadratic Functions' },
      {
        type: 'paragraph',
        text: String.raw`An $\varepsilon$-$\delta$ proof has two phases: scratchwork to factor out $|x - a|$ from $|f(x) - L|$ and discover a candidate $\delta$, followed by the formal proof that verifies the implication. For quadratic functions, a second $x$-dependent factor appears alongside $|x - a|$; we bound it by first imposing a preliminary cap such as $\delta \le 1$.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: String.raw`Why Choose $\delta = \min(1, \varepsilon/M)$?`,
        body: [
          String.raw`Suppose we need to control $|x^2 + 3x - 4| = |x - 1|\,|x + 4|$. If we restrict $\delta \le 1$, then $|x - 1| < 1$ implies $0 < x < 2$, which forces $4 < x + 4 < 6$, so $|x + 4| < 6$.`,
          String.raw`Under that cap, $|x - 1|\,|x + 4| < 6|x - 1|$. To make the right-hand side smaller than $\varepsilon$, we also require $|x - 1| < \varepsilon/6$. Picking $\delta = \min(1, \varepsilon/6)$ enforces both inequalities at once.`,
        ],
      },
      { type: 'heading', text: '3. Limit Laws and Proof of the Sum Rule' },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Limit Algebra Laws (Theorem 2.1)',
        body: [
          String.raw`Suppose $\lim_{x \to a} f(x) = L$ and $\lim_{x \to a} g(x) = M$ exist as finite real numbers, and let $c \in \mathbb{R}$ be a constant. Then:`,
        ],
        latex: String.raw`\begin{aligned}
\text{Constant \& identity:}\quad & \lim_{x \to a} c = c, \qquad \lim_{x \to a} x = a \\
\text{Sum \& difference:}\quad & \lim_{x \to a} [f(x) \pm g(x)] = L \pm M \\
\text{Product \& scalar:}\quad & \lim_{x \to a} [c\,f(x)] = cL, \qquad \lim_{x \to a} [f(x)g(x)] = LM \\
\text{Quotient ($M \ne 0$):}\quad & \lim_{x \to a} \frac{f(x)}{g(x)} = \frac{L}{M} \\
\text{Power ($n \in \mathbb{N}$):}\quad & \lim_{x \to a} [f(x)]^n = L^n \\
\text{Root:}\quad & \lim_{x \to a} \sqrt[n]{f(x)} = \sqrt[n]{L} \quad (\text{if $n$ is even, } f(x) \ge 0 \text{ and } L \ge 0)
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`To see how these laws are proved from $\varepsilon$-$\delta$, here is the proof of the sum rule. Given any $\varepsilon > 0$, we budget $\varepsilon/2$ for each function and combine the errors with the triangle inequality:`,
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`Because $\lim_{x \to a} f(x) = L$, for $\frac{\varepsilon}{2} > 0$ there exists $\delta_1 > 0$ such that $0 < |x - a| < \delta_1 \implies |f(x) - L| < \frac{\varepsilon}{2}$.`,
          String.raw`Because $\lim_{x \to a} g(x) = M$, for $\frac{\varepsilon}{2} > 0$ there exists $\delta_2 > 0$ such that $0 < |x - a| < \delta_2 \implies |g(x) - M| < \frac{\varepsilon}{2}$.`,
          String.raw`Set $\delta = \min(\delta_1, \delta_2)$. Whenever $0 < |x - a| < \delta$, both bounds hold simultaneously.`,
          String.raw`By the triangle inequality, $|(f(x) + g(x)) - (L + M)| = |(f(x) - L) + (g(x) - M)| \le |f(x) - L| + |g(x) - M| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon$. This completes the proof.`,
        ],
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Direct Substitution for Polynomials and Rational Functions',
        body: [
          String.raw`Repeated application of the limit laws gives $\lim_{x \to a} P(x) = P(a)$ for every polynomial $P(x)$. For any rational function $\frac{P(x)}{Q(x)}$, direct substitution gives $\frac{P(a)}{Q(a)}$ whenever $Q(a) \ne 0$.`,
        ],
      },
      { type: 'heading', text: '4. The 0/0 Form: Factoring and Rationalizing' },
      {
        type: 'paragraph',
        text: String.raw`Getting $\frac{0}{0}$ after direct substitution is not an answer—it is a signal that a common $(x - a)$ factor is hidden in both numerator and denominator. Factoring resolves polynomial quotients, while multiplying numerator and denominator by the conjugate reveals the hidden $(x - a)$ factor in radical expressions.`,
      },
      { type: 'heading', text: '5. Infinite Limits and Limits at Infinity' },
      {
        type: 'paragraph',
        text: String.raw`If $f(x)$ grows without bound as $x \to a$, we write $\lim_{x \to a} f(x) = +\infty$ (or $-\infty$ if it drops without bound), producing a vertical asymptote. Conversely, if $f(x)$ approaches a finite number $L$ as $x \to +\infty$ or $x \to -\infty$, the line $y = L$ is a horizontal asymptote.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Definitions of Limits at Infinity and Infinite Limits',
        body: [
          String.raw`The formal quantifier statements mirror $\varepsilon$-$\delta$, replacing closeness with arbitrarily large thresholds $M$ or $B$:`,
        ],
        latex: String.raw`\begin{aligned}
\lim_{x \to +\infty} f(x) = L &\iff \forall \varepsilon > 0,\ \exists M \in \mathbb{R},\ \forall x > M \implies |f(x) - L| < \varepsilon \\
\lim_{x \to a} f(x) = +\infty &\iff \forall B > 0,\ \exists \delta > 0,\ \forall x:\ 0 < |x - a| < \delta \implies f(x) > B
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`For $\frac{\infty}{\infty}$ rational limits, divide numerator and denominator by the highest power of $x$ (the dominant term) and apply $\lim_{x \to \pm\infty} \frac{c}{x^k} = 0$ ($k > 0$):`,
      },
      {
        type: 'formula',
        latex: String.raw`\lim_{x \to \infty} \frac{a_n x^n + \dots + a_0}{b_m x^m + \dots + b_0} = \begin{cases} 0, & n < m \\ \dfrac{a_n}{b_m}, & n = m \\ \operatorname{sgn}\!\left(\dfrac{a_n}{b_m}\right)\infty, & n > m \end{cases}`,
        caption: String.raw`When $x \to -\infty$ and $n > m$, the sign is given by $(-1)^{n-m}\operatorname{sgn}(a_n/b_m)$.`,
      },
      { type: 'heading', text: '6. The Infinity Minus Infinity Form and the Even-Root Trap' },
      {
        type: 'paragraph',
        text: String.raw`In an $\infty - \infty$ form, assuming "two infinities cancel to zero" is a classic mistake. For radical differences, multiply and divide by the conjugate to turn $\infty - \infty$ into $\frac{\infty}{\infty}$.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: String.raw`Classic Trap: $\sqrt{x^2} = -x$ as $x \to -\infty$`,
        body: [
          String.raw`A principal square root is never negative, so $\sqrt{x^2} = |x|$ holds for every real number $x$.`,
          String.raw`As $x \to +\infty$, $x > 0$ so $|x| = x$. As $x \to -\infty$, $x < 0$ so you must write $|x| = -x$. Missing this minus sign flips the sign of the entire limit.`,
        ],
        latex: String.raw`\sqrt{x^2 + bx} = \sqrt{x^2\!\left(1 + \frac{b}{x}\right)} = |x|\sqrt{1 + \frac{b}{x}} = \begin{cases} +x\sqrt{1 + \frac{b}{x}}, & x \to +\infty \\ -x\sqrt{1 + \frac{b}{x}}, & x \to -\infty \end{cases}`,
      },
      { type: 'heading', text: '7. The Squeeze (Sandwich) Theorem' },
      {
        type: 'paragraph',
        text: String.raw`A function like $\sin(1/x)$ oscillates infinitely often near $x = 0$, so its limit cannot be found directly. However, if we trap it between $-1$ and $1$ and multiply by a factor heading to zero, the product gets pinched between two bounds sharing the same limit.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'The Squeeze (Sandwich) Theorem (Theorem 2.2)',
        body: [
          String.raw`If $g(x) \le f(x) \le h(x)$ on a punctured neighborhood of $a$, and $\lim_{x \to a} g(x) = \lim_{x \to a} h(x) = L$, then $\lim_{x \to a} f(x)$ exists and equals $L$.`,
          String.raw`Immediate corollary ("zero times bounded"): if $\lim_{x \to a} f(x) = 0$ and $g$ is bounded near $a$ ($|g(x)| \le M$), then $\lim_{x \to a} f(x)g(x) = 0$. For instance, $-|x| \le x\sin(1/x) \le |x|$ gives $\lim_{x \to 0} x\sin(1/x) = 0$.`,
        ],
        latex: String.raw`g(x) \le f(x) \le h(x) \ \text{and}\ \lim_{x \to a} g(x) = \lim_{x \to a} h(x) = L \implies \lim_{x \to a} f(x) = L`,
      },
      { type: 'heading', text: '8. The Number e and the 1 to the Infinity Form' },
      {
        type: 'paragraph',
        text: String.raw`When the base approaches $1$ and the exponent grows to $\pm\infty$, we encounter the indeterminate form $1^\infty$. Because the base is only close to $1$ (not identically $1$), raising it to a huge power can magnify the tiny deviation into any positive real number. Our anchor is the limit definition of Euler's number $e$:`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: String.raw`The $e$ Limit and the $1^\infty$ Rule`,
        body: [
          String.raw`If $\lim u(x) = 0$, $\lim v(x) = \pm\infty$, and $\lim u(x)v(x) = \lambda$ (whether $x \to \infty$ or $x \to a$), then:`,
        ],
        latex: String.raw`\begin{aligned}
\text{Core definition:}\quad & \lim_{x \to \infty} \left(1 + \frac{1}{x}\right)^x = e, \qquad \lim_{t \to 0} (1 + t)^{1/t} = e \\
\text{General rule:}\quad & \lim [1 + u(x)]^{v(x)} = e^{\,\lim u(x)v(x)} = e^{\lambda}
\end{aligned}`,
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t1-ex1',
        title: String.raw`$\varepsilon$-$\delta$ Proof for a Linear Function`,
        problem: String.raw`Use the $\varepsilon$-$\delta$ definition to prove that $\lim_{x \to 1} (2x + 3) = 5$.`,
        steps: [
          String.raw`Scratchwork: For a given $\varepsilon > 0$, simplify $|f(x) - L| < \varepsilon$: $|(2x + 3) - 5| = |2x - 2| = 2|x - 1| < \varepsilon$.`,
          String.raw`Dividing by $2$ gives $|x - 1| < \frac{\varepsilon}{2}$, which suggests choosing $\delta = \frac{\varepsilon}{2}$.`,
          String.raw`Formal proof: Let $\varepsilon > 0$ be given, and set $\delta = \frac{\varepsilon}{2} > 0$.`,
          String.raw`For every $x$ satisfying $0 < |x - 1| < \delta$, we get $|(2x + 3) - 5| = 2|x - 1| < 2\delta = 2\left(\frac{\varepsilon}{2}\right) = \varepsilon$.`,
        ],
        finalAnswer: String.raw`Choosing $\delta = \frac{\varepsilon}{2}$ verifies the definition, so $\lim_{x \to 1} (2x + 3) = 5$.`,
      },
      {
        id: 'ch2-t1-ex2',
        title: String.raw`Explicit $\delta$ Construction for a Quadratic Function`,
        problem: String.raw`Prove using $\varepsilon$-$\delta$ that $\lim_{x \to 1} (x^2 + 3x) = 4$.`,
        steps: [
          String.raw`Factor $|f(x) - L|$: $|(x^2 + 3x) - 4| = |x^2 + 3x - 4| = |x - 1|\,|x + 4|$.`,
          String.raw`To bound $|x + 4|$, first require $\delta \le 1$. Then $|x - 1| < 1 \iff -1 < x - 1 < 1 \iff 0 < x < 2$.`,
          String.raw`Adding $4$ across gives $4 < x + 4 < 6$, so $|x + 4| < 6$.`,
          String.raw`Hence, whenever $\delta \le 1$, $|x - 1|\,|x + 4| < 6|x - 1|$. To make this less than $\varepsilon$, we also need $|x - 1| < \frac{\varepsilon}{6}$.`,
          String.raw`Formal proof: Given $\varepsilon > 0$, choose $\delta = \min\!\left(1, \frac{\varepsilon}{6}\right) > 0$. If $0 < |x - 1| < \delta$, then both $|x - 1| < 1$ (giving $|x + 4| < 6$) and $|x - 1| < \frac{\varepsilon}{6}$ hold, so $|(x^2 + 3x) - 4| < \frac{\varepsilon}{6} \cdot 6 = \varepsilon$.`,
        ],
        finalAnswer: String.raw`With $\delta = \min\!\left(1, \frac{\varepsilon}{6}\right)$, $\lim_{x \to 1} (x^2 + 3x) = 4$ is proved.`,
      },
      {
        id: 'ch2-t1-ex3',
        title: String.raw`Rationalizing a 0/0 Limit with Radicals`,
        problem: String.raw`Evaluate $\lim_{x \to 0} \frac{\sqrt{x + 4} - 2}{x}$.`,
        steps: [
          String.raw`Direct substitution yields $\frac{\sqrt{4} - 2}{0} = \frac{0}{0}$, an indeterminate form.`,
          String.raw`Multiply numerator and denominator by the conjugate $\sqrt{x + 4} + 2$:`,
          String.raw`$\lim_{x \to 0} \frac{(\sqrt{x + 4} - 2)(\sqrt{x + 4} + 2)}{x(\sqrt{x + 4} + 2)} = \lim_{x \to 0} \frac{(x + 4) - 4}{x(\sqrt{x + 4} + 2)} = \lim_{x \to 0} \frac{x}{x(\sqrt{x + 4} + 2)}$.`,
          String.raw`Since $x \ne 0$ in the limit, cancel $x$: $\lim_{x \to 0} \frac{1}{\sqrt{x + 4} + 2}$.`,
          String.raw`Apply the quotient and root limit laws at $x = 0$: $\frac{1}{\sqrt{4} + 2} = \frac{1}{4}$.`,
        ],
        finalAnswer: String.raw`$\frac{1}{4}$`,
      },
      {
        id: 'ch2-t1-ex4',
        title: String.raw`$\infty - \infty$ as $x \to -\infty$ and the Even-Root Sign`,
        problem: String.raw`Evaluate $\lim_{x \to -\infty} \left(\sqrt{x^2 + 6x} + x\right)$.`,
        steps: [
          String.raw`As $x \to -\infty$, $\sqrt{x^2 + 6x} \to +\infty$ while $x \to -\infty$, giving the indeterminate form $\infty - \infty$.`,
          String.raw`Multiply and divide by the conjugate $\sqrt{x^2 + 6x} - x$: $\lim_{x \to -\infty} \frac{(x^2 + 6x) - x^2}{\sqrt{x^2 + 6x} - x} = \lim_{x \to -\infty} \frac{6x}{\sqrt{x^2 + 6x} - x}$.`,
          String.raw`Factor $x^2$ out of the radical: $\sqrt{x^2(1 + 6/x)} = |x|\sqrt{1 + 6/x}$.`,
          String.raw`Because $x \to -\infty$, we have $x < 0$, so $|x| = -x$. The denominator becomes $-x\sqrt{1 + 6/x} - x = -x\left(\sqrt{1 + 6/x} + 1\right)$.`,
          String.raw`Cancel $x$ and use $\lim_{x \to -\infty} \frac{6}{x} = 0$: $\lim_{x \to -\infty} \frac{6}{-\sqrt{1 + 6/x} - 1} = \frac{6}{-1 - 1} = -3$.`,
        ],
        finalAnswer: String.raw`$-3$`,
      },
      {
        id: 'ch2-t1-ex5',
        title: String.raw`The $1^\infty$ Form and the $e$ Limit`,
        problem: String.raw`Evaluate $\lim_{x \to \infty} \left(\frac{x^2 + 2x + 3}{x^2 + 4}\right)^{2x + 3}$.`,
        steps: [
          String.raw`As $x \to \infty$, the base approaches $1$ while the exponent approaches $+\infty$, giving the $1^\infty$ form.`,
          String.raw`Rewrite the base as $1 + u(x)$: $\frac{x^2 + 2x + 3}{x^2 + 4} = 1 + \frac{x^2 + 2x + 3 - (x^2 + 4)}{x^2 + 4} = 1 + \frac{2x - 1}{x^2 + 4}$.`,
          String.raw`Here $u(x) = \frac{2x - 1}{x^2 + 4} \to 0$ and $v(x) = 2x + 3 \to +\infty$.`,
          String.raw`Compute the exponent limit: $\lim_{x \to \infty} u(x)v(x) = \lim_{x \to \infty} \frac{(2x - 1)(2x + 3)}{x^2 + 4} = \lim_{x \to \infty} \frac{4x^2 + 4x - 3}{x^2 + 4} = 4$.`,
          String.raw`By the $1^\infty$ rule, the limit is $e^{\lambda} = e^4$.`,
        ],
        finalAnswer: String.raw`$e^4$`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t1-q1',
        difficulty: 'Temel',
        prompt: String.raw`For $\lim_{x \to 2} (3x - 1) = 5$ and $\varepsilon = 0.06$, find the largest $\delta > 0$ such that $0 < |x - 2| < \delta \implies |(3x - 1) - 5| < 0.06$.`,
        hint: String.raw`Rewrite $|(3x - 1) - 5|$ in terms of $|x - 2|$.`,
        answer: String.raw`$\delta = 0.02$`,
        steps: [
          String.raw`Simplify the distance: $|(3x - 1) - 5| = |3x - 6| = 3|x - 2|$.`,
          String.raw`Divide $3|x - 2| < 0.06$ by $3$ to get $|x - 2| < 0.02$.`,
          String.raw`Thus the largest valid radius is $\delta = 0.02$.`,
        ],
      },
      {
        id: 'ch2-t1-q2',
        difficulty: 'Temel',
        prompt: String.raw`Evaluate $\lim_{x \to -3} \frac{x^2 + x - 6}{x^2 - 9}$.`,
        hint: String.raw`Factor both numerator and denominator to cancel $(x + 3)$.`,
        answer: String.raw`$\frac{5}{6}$`,
        steps: [
          String.raw`Substituting $x = -3$ yields $\frac{9 - 3 - 6}{9 - 9} = \frac{0}{0}$.`,
          String.raw`Factor: $\frac{(x + 3)(x - 2)}{(x + 3)(x - 3)}$.`,
          String.raw`Cancel $(x + 3)$ for $x \ne -3$: $\lim_{x \to -3} \frac{x - 2}{x - 3} = \frac{-3 - 2}{-3 - 3} = \frac{-5}{-6} = \frac{5}{6}$.`,
        ],
      },
      {
        id: 'ch2-t1-q3',
        difficulty: 'Orta',
        prompt: String.raw`Evaluate $\lim_{x \to -\infty} \frac{3x - 5}{\sqrt{4x^2 + x}}$.`,
        hint: String.raw`Remember that for $x < 0$, $\sqrt{x^2} = |x| = -x$.`,
        answer: String.raw`$-\frac{3}{2}$`,
        steps: [
          String.raw`Factor $x^2$ out of the square root: $\sqrt{4x^2 + x} = |x|\sqrt{4 + \frac{1}{x}}$.`,
          String.raw`Since $x \to -\infty$ ($x < 0$), replace $|x|$ with $-x$.`,
          String.raw`Divide numerator and denominator by $x$: $\lim_{x \to -\infty} \frac{3 - \frac{5}{x}}{-\sqrt{4 + \frac{1}{x}}} = \frac{3 - 0}{-\sqrt{4 + 0}} = -\frac{3}{2}$.`,
        ],
      },
      {
        id: 'ch2-t1-q4',
        difficulty: 'Orta',
        prompt: String.raw`Use the Squeeze Theorem to evaluate $\lim_{x \to 0} x^2 \cos\!\left(\frac{3}{x}\right)$.`,
        hint: String.raw`The cosine function is always trapped in $[-1, 1]$.`,
        answer: String.raw`$0$`,
        steps: [
          String.raw`For all $x \ne 0$, $-1 \le \cos\!\left(\frac{3}{x}\right) \le 1$.`,
          String.raw`Multiply through by $x^2 > 0$ (preserving inequality direction): $-x^2 \le x^2 \cos\!\left(\frac{3}{x}\right) \le x^2$.`,
          String.raw`Since $\lim_{x \to 0} (-x^2) = 0$ and $\lim_{x \to 0} x^2 = 0$, the Squeeze Theorem forces $\lim_{x \to 0} x^2 \cos\!\left(\frac{3}{x}\right) = 0$.`,
        ],
      },
      {
        id: 'ch2-t1-q5',
        difficulty: 'İleri',
        prompt: String.raw`Evaluate $\lim_{x \to 0} (1 + 5x)^{2/x}$.`,
        hint: String.raw`Substitute $t = \frac{1}{x}$ or apply the $1^\infty$ rule directly.`,
        answer: String.raw`$e^{10}$`,
        steps: [
          String.raw`As $x \to 0$, $1 + 5x \to 1$ and $\frac{2}{x} \to \pm\infty$, giving the $1^\infty$ form.`,
          String.raw`Let $t = \frac{1}{x}$; as $x \to 0$, $|t| \to \infty$, giving $\lim_{|t| \to \infty} \left(1 + \frac{5}{t}\right)^{2t}$.`,
          String.raw`With $u(t) = \frac{5}{t}$ and $v(t) = 2t$, the product $u(t)v(t) = 10$ is constant.`,
          String.raw`Both sides ($t \to +\infty$ and $t \to -\infty$) converge to $e^{10}$.`,
        ],
      },
    ],
  },
  {
    id: 'ch2-t2',
    chapterId: 'ch2',
    number: '2.2',
    title: 'One-Sided Limits',
    shortSummary: 'Left- and right-hand limits, existence criterion, piecewise, |x|, sgn, and floor limits.',
    pdfPages: 'Book pp. 86–87',
    blocks: [
      { type: 'heading', text: '1. Why One-Sided Limits Exist' },
      {
        type: 'paragraph',
        text: String.raw`A two-sided limit demands that $f(x)$ approach the same value from both the left and the right of $a$. Yet many functions behave differently on each side: piecewise definitions at split points, absolute-value and floor functions, and domain endpoints of closed intervals $[a, b]$ (where we can only approach $a$ from the right and $b$ from the left). One-sided limits capture these behaviors cleanly.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Right-Hand and Left-Hand Limit Definitions',
        body: [
          String.raw`Approaching $a$ with $x > a$ is a right-hand limit ($x \to a^+$); approaching with $x < a$ is a left-hand limit ($x \to a^-$):`,
        ],
        latex: String.raw`\begin{aligned}
\lim_{x \to a^+} f(x) = L_1 &\iff \forall \varepsilon > 0,\ \exists \delta > 0:\ a < x < a + \delta \implies |f(x) - L_1| < \varepsilon \\
\lim_{x \to a^-} f(x) = L_2 &\iff \forall \varepsilon > 0,\ \exists \delta > 0:\ a - \delta < x < a \implies |f(x) - L_2| < \varepsilon
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Existence Criterion for Two-Sided Limits',
        body: [
          String.raw`A two-sided limit exists if and only if both one-sided limits exist and agree. Note that $f(a)$ need not equal $L$—in fact, $f(a)$ need not even be defined.`,
        ],
        latex: String.raw`\lim_{x \to a} f(x) = L \iff \lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = L`,
      },
      {
        type: 'diagram',
        diagramId: 'one-sided-jump',
        caption: String.raw`At a jump point, both $L^-$ and $L^+$ exist separately, but $L^- \ne L^+$, so the two-sided limit fails to exist.`,
      },
      { type: 'heading', text: '2. Absolute Value, Signum (sgn), and Floor Functions' },
      {
        type: 'paragraph',
        text: String.raw`The golden rule for one-sided limits is to fix which side of $a$ the variable $x$ lives on and strip away absolute values, signum, or floor brackets before taking the limit:`,
      },
      {
        type: 'list',
        items: [
          String.raw`Absolute value: as $x \to a^+$, $x - a > 0$ so $|x - a| = x - a$; as $x \to a^-$, $x - a < 0$ so $|x - a| = -(x - a)$. Thus $\lim_{x \to a^+} \frac{|x - a|}{x - a} = 1$ and $\lim_{x \to a^-} \frac{|x - a|}{x - a} = -1$.`,
          String.raw`Signum function $\operatorname{sgn}(x)$: $\lim_{x \to 0^+} \operatorname{sgn}(x) = +1$, $\lim_{x \to 0^-} \operatorname{sgn}(x) = -1$, and the two-sided limit does not exist.`,
          String.raw`Floor function $[\![x]\!]$: for every integer $n \in \mathbb{Z}$, just to the right ($n < x < n + 1$) we have $[\![x]\!] = n$, and just to the left ($n - 1 < x < n$) we have $[\![x]\!] = n - 1$. At any non-integer $c \notin \mathbb{Z}$, $\lim_{x \to c} [\![x]\!] = [\![c]\!]$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: String.raw`Sign Flip Inside Floor: $[\![-x]\!]$`,
        body: [
          String.raw`When $x$ approaches an integer $n$ from the right ($x = n + 0.01$), the value $-x = -n - 0.01$ lies just to the left of $-n$, so $[\![-x]\!] = -n - 1$.`,
          String.raw`Similarly, as $x \to n^-$, $-x \to (-n)^+$ so $[\![-x]\!] = -n$. Checking a concrete sample number near $n$ prevents sign errors.`,
        ],
      },
      { type: 'heading', text: '3. Piecewise Functions and Split Points' },
      {
        type: 'paragraph',
        text: String.raw`At a split point $a$ of a piecewise function, compute the left limit using the $x < a$ branch and the right limit using the $x > a$ branch. The value listed for $x = a$ plays no role in deciding whether the limit exists—it only enters later when checking continuity.`,
      },
      { type: 'heading', text: '4. Exponential One-Sided Limits of the Form $e^{1/x}$' },
      {
        type: 'paragraph',
        text: String.raw`When $1/x$ sits in the exponent, approaching $0$ from opposite sides sends the exponent to opposite infinities: as $x \to 0^+$, $\frac{1}{x} \to +\infty$; as $x \to 0^-$, $\frac{1}{x} \to -\infty$.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\lim_{x \to 0^+} e^{1/x} &= +\infty, \qquad & \lim_{x \to 0^-} e^{1/x} &= 0 \\
\lim_{x \to 0^+} \frac{1}{1 + e^{1/x}} &= 0, \qquad & \lim_{x \to 0^-} \frac{1}{1 + e^{1/x}} &= 1
\end{aligned}`,
        caption: String.raw`The same behavior holds for any base $a > 1$ in $a^{1/x}$ (for $0 < a < 1$, the two sides swap).`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: String.raw`Common Mistake: Calling $\lim_{x \to 0} e^{1/x}$ Infinite`,
        body: [
          String.raw`Because the right-hand limit is $+\infty$ while the left-hand limit is $0$, the two-sided limit $\lim_{x \to 0} e^{1/x}$ is not $+\infty$—it simply does not exist.`,
        ],
      },
      {
        type: 'heading',
        text: '5. Quick Summary and Strategy',
      },
      {
        type: 'table',
        caption: 'Key functions exhibiting jump or asymmetric one-sided limits',
        headers: ['Expression', 'Point', 'Left Limit', 'Right Limit', 'Two-Sided Limit'],
        rows: [
          [String.raw`$\dfrac{|x - a|}{x - a}$`, '$a$', '$-1$', '$+1$', 'DNE'],
          [String.raw`$\operatorname{sgn}(x)$`, '$0$', '$-1$', '$+1$', 'DNE'],
          [String.raw`$[\![x]\!]$`, String.raw`$n \in \mathbb{Z}$`, '$n - 1$', '$n$', 'DNE'],
          [String.raw`$[\![-x]\!]$`, String.raw`$n \in \mathbb{Z}$`, '$-n$', '$-n - 1$', 'DNE'],
          [String.raw`$e^{1/x}$`, '$0$', '$0$', String.raw`$+\infty$`, 'DNE'],
          [String.raw`$\dfrac{1}{1 + 2^{1/x}}$`, '$0$', '$1$', '$0$', 'DNE'],
        ],
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'One-Sided Limits at Domain Endpoints',
        body: [
          String.raw`When a function is defined only on a closed interval $[a, b]$ (such as $\sqrt{x - a}$ or $\sqrt{b - x}$), $a$ can only be approached from the right and $b$ only from the left. Accordingly, we take $\lim_{x \to a} f(x) = \lim_{x \to a^+} f(x)$ and $\lim_{x \to b} f(x) = \lim_{x \to b^-} f(x)$.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t2-ex1',
        title: 'Parameter Condition for a Piecewise Limit to Exist',
        problem: String.raw`For $f(x) = \begin{cases} mx + n, & x > -1 \\ 3, & x = -1 \\ mx + 2, & x < -1 \end{cases}$, find all values of $m$ and $n$ such that $\lim_{x \to -1} f(x)$ exists.`,
        steps: [
          String.raw`Right-hand limit (using the $x > -1$ branch): $\lim_{x \to -1^+} (mx + n) = -m + n$.`,
          String.raw`Left-hand limit (using the $x < -1$ branch): $\lim_{x \to -1^-} (mx + 2) = -m + 2$.`,
          String.raw`By the existence criterion, set both one-sided limits equal: $-m + n = -m + 2$.`,
          String.raw`Cancel $-m$ from both sides to obtain $n = 2$; the slope $m$ can be any real number.`,
          String.raw`Note that $f(-1) = 3$ is irrelevant to whether the limit exists.`,
        ],
        finalAnswer: String.raw`$n = 2$ and $m \in \mathbb{R}$ (arbitrary)`,
      },
      {
        id: 'ch2-t2-ex2',
        title: String.raw`Comparing Absolute Value and Signum ($\operatorname{sgn}$) Limits`,
        problem: String.raw`Determine whether $\lim_{x \to 2} \frac{|x - 2|}{x - 2}$ and $\lim_{x \to 0} x^2 \operatorname{sgn}(x)$ exist.`,
        steps: [
          String.raw`First limit from the right: for $x > 2$, $|x - 2| = x - 2$, so $\lim_{x \to 2^+} \frac{x - 2}{x - 2} = 1$.`,
          String.raw`From the left: for $x < 2$, $|x - 2| = -(x - 2)$, so $\lim_{x \to 2^-} \frac{-(x - 2)}{x - 2} = -1$.`,
          String.raw`Since $1 \ne -1$, $\lim_{x \to 2} \frac{|x - 2|}{x - 2}$ does not exist.`,
          String.raw`Second limit from the right: for $x > 0$, $\operatorname{sgn}(x) = 1$, so $\lim_{x \to 0^+} x^2 \cdot 1 = 0$.`,
          String.raw`From the left: for $x < 0$, $\operatorname{sgn}(x) = -1$, so $\lim_{x \to 0^-} x^2 \cdot (-1) = 0$. Both sides agree at $0$, so $\lim_{x \to 0} x^2 \operatorname{sgn}(x) = 0$.`,
        ],
        finalAnswer: String.raw`$\lim_{x \to 2} \frac{|x - 2|}{x - 2}$ does not exist; $\lim_{x \to 0} x^2 \operatorname{sgn}(x) = 0$.`,
      },
      {
        id: 'ch2-t2-ex3',
        title: 'Floor Function at an Integer vs. a Non-Integer',
        problem: String.raw`Find the limits of $f(x) = x - [\![x]\!]$ at $x = 2$ and $x = \frac{3}{2}$.`,
        steps: [
          String.raw`At $x = 2$ from the right: for $2 < x < 3$, $[\![x]\!] = 2$, so $\lim_{x \to 2^+} (x - [\![x]\!]) = \lim_{x \to 2^+} (x - 2) = 0$.`,
          String.raw`From the left: for $1 < x < 2$, $[\![x]\!] = 1$, so $\lim_{x \to 2^-} (x - [\![x]\!]) = \lim_{x \to 2^-} (x - 1) = 1$.`,
          String.raw`Since $0 \ne 1$, the two-sided limit at $x = 2$ does not exist.`,
          String.raw`At $x = \frac{3}{2}$, which is not an integer, $[\![x]\!] = 1$ throughout the open interval $(1, 2)$.`,
          String.raw`Hence $\lim_{x \to (3/2)^+} (x - 1) = \lim_{x \to (3/2)^-} (x - 1) = \frac{3}{2} - 1 = \frac{1}{2}$.`,
        ],
        finalAnswer: String.raw`No limit at $x = 2$; $\lim_{x \to 3/2} (x - [\![x]\!]) = \frac{1}{2}$.`,
      },
      {
        id: 'ch2-t2-ex4',
        title: String.raw`One-Sided Limits of $1/(1 + 2^{1/x})$`,
        problem: String.raw`Evaluate $\lim_{x \to 0^+} \frac{1}{1 + 2^{1/x}}$ and $\lim_{x \to 0^-} \frac{1}{1 + 2^{1/x}}$. Does the two-sided limit exist at $x = 0$?`,
        steps: [
          String.raw`As $x \to 0^+$, $x$ is positive and shrinks to $0$, so $\frac{1}{x} \to +\infty$.`,
          String.raw`Because $2 > 1$, $\lim_{x \to 0^+} 2^{1/x} = +\infty$, so the denominator grows without bound and $\lim_{x \to 0^+} \frac{1}{1 + 2^{1/x}} = 0$.`,
          String.raw`As $x \to 0^-$, $x$ is negative and approaches $0$, so $\frac{1}{x} \to -\infty$.`,
          String.raw`Then $\lim_{x \to 0^-} 2^{1/x} = 0$, giving $\lim_{x \to 0^-} \frac{1}{1 + 2^{1/x}} = \frac{1}{1 + 0} = 1$.`,
          String.raw`Because $0 \ne 1$, the two-sided limit at $x = 0$ does not exist.`,
        ],
        finalAnswer: String.raw`Right limit $0$, left limit $1$; two-sided limit at $x = 0$ does not exist.`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t2-q1',
        difficulty: 'Temel',
        prompt: String.raw`Evaluate $\lim_{x \to 3^-} \frac{x^2 - 9}{|x - 3|}$.`,
        hint: String.raw`For $x < 3$, determine the sign of $x - 3$ before dropping the absolute value bars.`,
        answer: String.raw`$-6$`,
        steps: [
          String.raw`Since $x \to 3^-$, we have $x < 3$, so $x - 3 < 0$.`,
          String.raw`By definition of absolute value, $|x - 3| = -(x - 3)$.`,
          String.raw`Factor the numerator: $\frac{(x - 3)(x + 3)}{-(x - 3)} = -(x + 3)$.`,
          String.raw`Evaluate the limit: $\lim_{x \to 3^-} [-(x + 3)] = -(3 + 3) = -6$.`,
        ],
      },
      {
        id: 'ch2-t2-q2',
        difficulty: 'Temel',
        prompt: String.raw`Compute $\lim_{x \to 4^+} [\![x]\!]$ and $\lim_{x \to 4^-} [\![x]\!]$, and state whether $\lim_{x \to 4} [\![x]\!]$ exists.`,
        hint: String.raw`Check the floor value at a sample point just above $4$ ($4.01$) and just below $4$ ($3.99$).`,
        answer: String.raw`Right limit $4$, left limit $3$; the limit does not exist.`,
        steps: [
          String.raw`For $4 < x < 5$, $[\![x]\!] = 4$, so $\lim_{x \to 4^+} [\![x]\!] = 4$.`,
          String.raw`For $3 < x < 4$, $[\![x]\!] = 3$, so $\lim_{x \to 4^-} [\![x]\!] = 3$.`,
          String.raw`Because $4 \ne 3$, $\lim_{x \to 4} [\![x]\!]$ does not exist.`,
        ],
      },
      {
        id: 'ch2-t2-q3',
        difficulty: 'Orta',
        prompt: String.raw`Evaluate $\lim_{x \to 0^+} \frac{e^{1/x} - 1}{e^{1/x} + 1}$ and $\lim_{x \to 0^-} \frac{e^{1/x} - 1}{e^{1/x} + 1}$.`,
        hint: String.raw`For the right limit, divide numerator and denominator by $e^{1/x}$; for the left limit, substitute $e^{1/x} \to 0$.`,
        answer: String.raw`Right limit $1$, left limit $-1$`,
        steps: [
          String.raw`As $x \to 0^+$, $e^{1/x} \to +\infty$ ($\frac{\infty}{\infty}$ form). Divide top and bottom by $e^{1/x}$: $\frac{1 - e^{-1/x}}{1 + e^{-1/x}}$.`,
          String.raw`Since $e^{-1/x} \to 0$ as $x \to 0^+$, the right limit is $\frac{1 - 0}{1 + 0} = 1$.`,
          String.raw`As $x \to 0^-$, $\frac{1}{x} \to -\infty$ so $e^{1/x} \to 0$, giving the left limit $\frac{0 - 1}{0 + 1} = -1$.`,
        ],
      },
      {
        id: 'ch2-t2-q4',
        difficulty: 'İleri',
        prompt: String.raw`Investigate the existence of $\lim_{x \to 2} \bigl([\![x]\!] + [\![-x]\!]\bigr)$ and find its value if it exists.`,
        hint: String.raw`Track where $-x$ lies on the intervals $x \in (1, 2)$ and $x \in (2, 3)$.`,
        answer: String.raw`The limit exists and equals $-1$.`,
        steps: [
          String.raw`Left side: for $1 < x < 2$, $[\![x]\!] = 1$ and $-2 < -x < -1$, so $[\![-x]\!] = -2$. Their sum is $1 + (-2) = -1$.`,
          String.raw`Right side: for $2 < x < 3$, $[\![x]\!] = 2$ and $-3 < -x < -2$, so $[\![-x]\!] = -3$. Their sum is $2 + (-3) = -1$.`,
          String.raw`Because both one-sided limits equal $-1$, $\lim_{x \to 2} ([\![x]\!] + [\![-x]\!]) = -1$ exists.`,
          String.raw`Remark: at $x = 2$ itself, $[\![2]\!] + [\![-2]\!] = 2 - 2 = 0$, which differs from the limit!`,
        ],
      },
    ],
  },
  {
    id: 'ch2-t3',
    chapterId: 'ch2',
    number: '2.3',
    title: 'Trigonometric Limits',
    shortSummary: 'Geometric proof of sin(x)/x → 1 and derived trigonometric limit techniques.',
    pdfPages: 'Book pp. 93–94',
    blocks: [
      { type: 'heading', text: '1. Geometric Proof of the Fundamental Trigonometric Limit' },
      {
        type: 'paragraph',
        text: String.raw`Direct substitution in $\lim_{\theta \to 0} \frac{\sin\theta}{\theta}$ yields $\frac{0}{0}$, and algebraic factoring cannot untangle $\sin\theta$ from $\theta$. Instead, we compare three nested areas on the unit circle and invoke the Squeeze Theorem. Crucially, the angle $\theta$ must be measured in radians.`,
      },
      {
        type: 'diagram',
        diagramId: 'sinx-over-x-sector',
        caption: String.raw`Nested area comparison on the unit circle: $\triangle OBH$, circular sector $OBA$, and right triangle $\triangle OCA$.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: String.raw`$\lim_{\theta \to 0} \frac{\sin\theta}{\theta} = 1$ (Radians)`,
        body: [
          String.raw`First assume $0 < \theta < \frac{\pi}{2}$. On the unit circle ($r = 1$), we have $OH = \cos\theta$, $BH = \sin\theta$, $OA = 1$, and $AC = \tan\theta$. Comparing the nested areas yields:`,
        ],
        latex: String.raw`\begin{aligned}
\text{Area}(\triangle OBH) &< \text{Area}(\text{sector } OBA) < \text{Area}(\triangle OCA) \\
\frac{1}{2}\cos\theta\sin\theta &< \frac{1}{2}\theta < \frac{1}{2}\cdot 1\cdot\tan\theta \\
\cos\theta &< \frac{\theta}{\sin\theta} < \frac{1}{\cos\theta} \qquad \left(\text{multiply by } \frac{2}{\sin\theta} > 0\right)
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`Because $\lim_{\theta \to 0^+} \cos\theta = 1$ and $\lim_{\theta \to 0^+} \frac{1}{\cos\theta} = 1$, the Squeeze Theorem forces $\lim_{\theta \to 0^+} \frac{\theta}{\sin\theta} = 1$. Taking reciprocals gives the right-hand limit $\lim_{\theta \to 0^+} \frac{\sin\theta}{\theta} = 1$.`,
      },
      {
        type: 'paragraph',
        text: String.raw`For the left-hand limit, notice that $\frac{\sin(-\theta)}{-\theta} = \frac{-\sin\theta}{-\theta} = \frac{\sin\theta}{\theta}$ is an even function. Thus $\lim_{\theta \to 0^-} \frac{\sin\theta}{\theta} = \lim_{\theta \to 0^+} \frac{\sin\theta}{\theta} = 1$. Since both sides agree, $\lim_{\theta \to 0} \frac{\sin\theta}{\theta} = 1$ is proved.`,
      },
      { type: 'heading', text: '2. Derived Standard Trigonometric Limits' },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Four Essential Consequences',
        body: [
          String.raw`From $\lim_{u \to 0} \frac{\sin u}{u} = 1$, the following four standard limits follow directly ($a, b \ne 0$):`,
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
        title: 'Radians Are Mandatory',
        body: [
          String.raw`The limit $\lim_{x \to 0} \frac{\sin x}{x} = 1$ holds only in radians. If $x$ is given in degrees, rewrite $\sin x^\circ = \sin\!\left(\frac{\pi x}{180}\right)$; the limit becomes $\frac{\pi}{180}$.`,
        ],
      },
      { type: 'heading', text: String.raw`3. Substitutions for $x \to a$ and $x \to \infty$` },
      {
        type: 'paragraph',
        text: String.raw`The pattern $\frac{\sin u}{u} \to 1$ only works when $u \to 0$. If the problem sends $x \to \frac{\pi}{2}$ or $x \to \infty$, introduce a new variable $t$ that approaches $0$:`,
      },
      {
        type: 'list',
        items: [
          String.raw`When $x \to a$ (e.g., $a = \frac{\pi}{2}$ or $\pi$), set $t = x - a$ so $t \to 0$, and apply cofunction/shift identities.`,
          String.raw`When $x \to \infty$ and the trig argument is $\frac{k}{x}$, set $t = \frac{k}{x}$ so $t \to 0$ and replace $x = \frac{k}{t}$.`,
          String.raw`Watch out: in $\lim_{x \to \infty} \frac{\sin x}{x}$, the argument goes to $\infty$, not $0$. The limit is $0$ (by squeezing $-1 \le \sin x \le 1$), not $1$.`,
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`Intuitively, for very small angles in radians, $\sin x \approx x$, $\tan x \approx x$, and $1 - \cos x \approx \frac{x^2}{2}$. These small-angle approximations appear everywhere in physics and engineering (such as the simple pendulum), and the table below summarizes their exact limit counterparts:`,
      },
      {
        type: 'table',
        caption: 'Summary of standard trigonometric limits (in radians)',
        headers: ['Limit Expression', 'Value', 'Key Condition'],
        rows: [
          [String.raw`$\lim_{u \to 0} \frac{\sin u}{u}$`, '$1$', String.raw`$u \to 0$, radians`],
          [String.raw`$\lim_{u \to 0} \frac{\tan u}{u}$`, '$1$', String.raw`$u \to 0$, radians`],
          [String.raw`$\lim_{u \to 0} \frac{\sin(au)}{\sin(bu)}$`, String.raw`$\frac{a}{b}$`, String.raw`$b \ne 0$`],
          [String.raw`$\lim_{u \to 0} \frac{1 - \cos u}{u}$`, '$0$', String.raw`$u \to 0$`],
          [String.raw`$\lim_{u \to 0} \frac{1 - \cos u}{u^2}$`, String.raw`$\frac{1}{2}$`, String.raw`$u \to 0$`],
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t3-ex1',
        title: 'Matching the Standard Ratio Pattern',
        problem: String.raw`Evaluate $\lim_{x \to 0} \frac{\sin 5x}{\sin 2x}$ and $\lim_{x \to 0} \frac{\tan 4x}{3x}$.`,
        steps: [
          String.raw`In the first limit, balance numerator with $5x$ and denominator with $2x$: $\lim_{x \to 0} \frac{\frac{\sin 5x}{5x} \cdot 5x}{\frac{\sin 2x}{2x} \cdot 2x}$.`,
          String.raw`As $x \to 0$, both $5x \to 0$ and $2x \to 0$, so both trigonometric ratios tend to $1$. Canceling $x$ leaves $\frac{5}{2}$.`,
          String.raw`In the second limit, rewrite $\frac{\tan 4x}{3x} = \frac{4}{3} \cdot \frac{\tan 4x}{4x}$.`,
          String.raw`Since $\lim_{x \to 0} \frac{\tan 4x}{4x} = 1$, the limit equals $\frac{4}{3} \cdot 1 = \frac{4}{3}$.`,
        ],
        finalAnswer: String.raw`$\frac{5}{2}$ and $\frac{4}{3}$`,
      },
      {
        id: 'ch2-t3-ex2',
        title: String.raw`Evaluating $\frac{1 - \cos 2x}{x^2}$ in Two Ways`,
        problem: String.raw`Evaluate $\lim_{x \to 0} \frac{1 - \cos 2x}{x^2}$ using both the half-angle identity and the standard formula.`,
        steps: [
          String.raw`Method 1 (Half-angle identity): since $\cos 2x = 1 - 2\sin^2 x$, we have $1 - \cos 2x = 2\sin^2 x$.`,
          String.raw`Thus $\lim_{x \to 0} \frac{2\sin^2 x}{x^2} = 2 \lim_{x \to 0} \left(\frac{\sin x}{x}\right)^2 = 2 \cdot 1^2 = 2$.`,
          String.raw`Method 2 (Standard pattern): rewrite $\frac{1 - \cos 2x}{x^2} = 4 \cdot \frac{1 - \cos(2x)}{(2x)^2}$.`,
          String.raw`Setting $u = 2x \to 0$ and using $\frac{1 - \cos u}{u^2} \to \frac{1}{2}$ yields $4 \cdot \frac{1}{2} = 2$.`,
        ],
        finalAnswer: String.raw`$2$`,
      },
      {
        id: 'ch2-t3-ex3',
        title: String.raw`Substitution at $x \to \frac{\pi}{2}$`,
        problem: String.raw`Evaluate $\lim_{x \to \pi/2} \frac{\cos x}{x - \frac{\pi}{2}}$.`,
        steps: [
          String.raw`Direct substitution at $x = \frac{\pi}{2}$ gives $\frac{\cos(\pi/2)}{0} = \frac{0}{0}$.`,
          String.raw`Set $t = x - \frac{\pi}{2}$, so $x = \frac{\pi}{2} + t$ and $t \to 0$ as $x \to \frac{\pi}{2}$.`,
          String.raw`By the shift identity, $\cos\!\left(\frac{\pi}{2} + t\right) = -\sin t$.`,
          String.raw`The limit becomes $\lim_{t \to 0} \frac{-\sin t}{t} = -\lim_{t \to 0} \frac{\sin t}{t} = -1$.`,
        ],
        finalAnswer: String.raw`$-1$`,
      },
      {
        id: 'ch2-t3-ex4',
        title: String.raw`Substitution as $x \to \infty$ in $x\sin(3/x)$`,
        problem: String.raw`Evaluate $\lim_{x \to \infty} x\sin\!\left(\frac{3}{x}\right)$.`,
        steps: [
          String.raw`As $x \to \infty$, $x$ grows unboundedly while $\sin(3/x) \to \sin 0 = 0$, producing the $\infty \cdot 0$ form.`,
          String.raw`Let $t = \frac{3}{x}$. Then $x \to \infty$ implies $t \to 0^+$, and $x = \frac{3}{t}$.`,
          String.raw`Substitute: $\lim_{t \to 0^+} \frac{3}{t}\sin t = 3 \lim_{t \to 0^+} \frac{\sin t}{t}$.`,
          String.raw`By the fundamental trigonometric limit, the result is $3 \cdot 1 = 3$.`,
        ],
        finalAnswer: String.raw`$3$`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t3-q1',
        difficulty: 'Temel',
        prompt: String.raw`Evaluate $\lim_{x \to 0} \frac{\sin^2(3x)}{x^2}$.`,
        hint: String.raw`Rewrite the expression as $\left(3 \cdot \frac{\sin 3x}{3x}\right)^2$.`,
        answer: String.raw`$9$`,
        steps: [
          String.raw`Rewrite: $\frac{\sin^2(3x)}{x^2} = \left(\frac{\sin 3x}{x}\right)^2 = \left(3 \cdot \frac{\sin 3x}{3x}\right)^2$.`,
          String.raw`As $x \to 0$, $3x \to 0$, so $\frac{\sin 3x}{3x} \to 1$.`,
          String.raw`By the power law, the limit is $(3 \cdot 1)^2 = 9$.`,
        ],
      },
      {
        id: 'ch2-t3-q2',
        difficulty: 'Orta',
        prompt: String.raw`Evaluate $\lim_{x \to 0} \frac{1 - \cos 4x}{x\sin 2x}$.`,
        hint: String.raw`Use the half-angle identity $1 - \cos 4x = 2\sin^2(2x)$.`,
        answer: String.raw`$4$`,
        steps: [
          String.raw`Apply the half-angle identity: $1 - \cos 4x = 2\sin^2(2x)$.`,
          String.raw`Substitute and cancel one $\sin 2x$ (valid for $x$ near $0$): $\frac{2\sin^2(2x)}{x\sin 2x} = \frac{2\sin 2x}{x}$.`,
          String.raw`Rewrite as $4 \cdot \frac{\sin 2x}{2x}$. Taking the limit gives $4 \cdot 1 = 4$.`,
        ],
      },
      {
        id: 'ch2-t3-q3',
        difficulty: 'İleri',
        prompt: String.raw`Evaluate $\lim_{x \to \pi/2} \frac{1 - \sin x}{\left(\frac{\pi}{2} - x\right)^2}$.`,
        hint: String.raw`Substitute $t = \frac{\pi}{2} - x$ and use $\sin\!\left(\frac{\pi}{2} - t\right) = \cos t$.`,
        answer: String.raw`$\frac{1}{2}$`,
        steps: [
          String.raw`Let $t = \frac{\pi}{2} - x$, so $x = \frac{\pi}{2} - t$ and $t \to 0$ as $x \to \frac{\pi}{2}$.`,
          String.raw`By the cofunction identity, $\sin x = \sin\!\left(\frac{\pi}{2} - t\right) = \cos t$.`,
          String.raw`The limit transforms to $\lim_{t \to 0} \frac{1 - \cos t}{t^2}$.`,
          String.raw`Using the standard limit $\frac{1 - \cos t}{t^2} \to \frac{1}{2}$, the answer is $\frac{1}{2}$.`,
        ],
      },
    ],
  },
  {
    id: 'ch2-t4',
    chapterId: 'ch2',
    number: '2.4',
    title: 'Continuity and Types of Discontinuity',
    shortSummary: 'Point and interval continuity, removable/jump/infinite discontinuities, and composition continuity.',
    pdfPages: 'Book pp. 100–104',
    blocks: [
      { type: 'heading', text: '1. Continuity at a Point: The Three-Part Checklist' },
      {
        type: 'paragraph',
        text: String.raw`Intuitively, a function is continuous at $x = a$ if its graph passes through the point with no hole, jump, or break—you can draw it without lifting your pencil. Rigorously, this breaks down into three conditions, all of which must hold simultaneously.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: String.raw`Continuity at $x = a$`,
        body: [
          String.raw`Let $f$ be defined on an open interval containing $a$. We say $f$ is continuous at $x = a$ if $\lim_{x \to a} f(x) = f(a)$. In practice, verify all three parts in order:`,
          String.raw`1. $f(a)$ is defined ($a$ belongs to the domain of $f$).`,
          String.raw`2. $\lim_{x \to a} f(x)$ exists as a finite real number ($\lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = L \in \mathbb{R}$).`,
          String.raw`3. The limit matches the function value ($L = f(a)$).`,
        ],
        latex: String.raw`\lim_{x \to a} f(x) = f(a)`,
      },
      {
        type: 'paragraph',
        text: String.raw`For continuity on a closed interval $[a, b]$, we require $f$ to be continuous at every point of the open interval $(a, b)$, right-continuous at $a$ ($\lim_{x \to a^+} f(x) = f(a)$), and left-continuous at $b$ ($\lim_{x \to b^-} f(x) = f(b)$).`,
      },
      { type: 'heading', text: '2. The Four Types of Discontinuity' },
      {
        type: 'diagram',
        diagramId: 'discontinuity-types',
        caption: String.raw`Characteristic graphs of discontinuities: removable hole, jump discontinuity, and infinite (vertical asymptote) discontinuity.`,
      },
      {
        type: 'table',
        caption: 'Classification of discontinuities',
        headers: ['Type', 'Analytic Criterion', 'Classic Example'],
        rows: [
          [
            'Removable',
            String.raw`$\lim_{x \to a} f(x) = L \in \mathbb{R}$ exists, but $f(a)$ is undefined or $f(a) \ne L$.`,
            String.raw`$f(x) = \frac{x^2 - 4}{x - 2}$ at $x = 2$`,
          ],
          [
            'Jump',
            String.raw`Both one-sided limits exist and are finite, but $L^- \ne L^+$.`,
            String.raw`$f(x) = [\![x]\!]$ or $\operatorname{sgn}(x)$`,
          ],
          [
            'Infinite',
            String.raw`At least one one-sided limit is $+\infty$ or $-\infty$.`,
            String.raw`$f(x) = \frac{1}{x - 1}$ at $x = 1$`,
          ],
          [
            'Essential (Oscillatory)',
            String.raw`At least one one-sided limit neither approaches a finite number nor $\pm\infty$.`,
            String.raw`$f(x) = \sin\!\left(\frac{1}{x}\right)$ at $x = 0$`,
          ],
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Fixing a Removable Discontinuity',
        body: [
          String.raw`A removable discontinuity earns its name because defining (or redefining) a single value $f(a) = L$ repairs the hole and makes the function continuous at $a$. Jump and infinite discontinuities cannot be repaired by adjusting a single point.`,
        ],
      },
      {
        type: 'formula',
        latex: String.raw`\tilde{f}(x) = \begin{cases} f(x), & x \ne a \\ \lim_{t \to a} f(t), & x = a \end{cases}`,
        caption: String.raw`The continuous extension $\tilde{f}$ that removes a hole discontinuity at $x = a$.`,
      },
      {
        type: 'heading',
        text: '3. Method for Parameter-Finding Continuity Problems',
      },
      {
        type: 'paragraph',
        text: String.raw`A classic exam task asks you to choose constants ($a, b, k, m$) so that a piecewise function is continuous everywhere. Following three steps keeps the algebra error-free:`,
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`Verify that each individual piece is continuous on its own open interval (watch for zero denominators and negative even roots).`,
          String.raw`At every junction $x = c$, write the matching equation $\lim_{x \to c^-} f(x) = f(c) = \lim_{x \to c^+} f(x)$.`,
          String.raw`Solve the resulting linear system and substitute the constants back to confirm both sides and the point value agree.`,
        ],
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Continuity of Elementary Functions',
        body: [
          String.raw`Polynomials, $\sin x$, $\cos x$, and $a^x$ ($a > 0$) are continuous on all of $\mathbb{R}$. Rational functions, $\tan x$, $\cot x$, $\ln x$, and $\sqrt[n]{x}$ are continuous at every point in their respective domains.`,
        ],
      },
      { type: 'heading', text: '4. Algebra of Continuous Functions and Composite Continuity' },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Continuity Laws and Composition Theorem',
        body: [
          String.raw`If $f$ and $g$ are continuous at $x = a$, then $f \pm g$, $c\,f$, $f \cdot g$, and $\frac{f}{g}$ (provided $g(a) \ne 0$) are also continuous at $x = a$.`,
          String.raw`Composite continuity: if $\lim_{x \to a} g(x) = L$ and $f$ is continuous at $L$, the limit passes inside $f$. In particular, if $g$ is continuous at $a$ and $f$ is continuous at $g(a)$, then $f \circ g$ is continuous at $a$.`,
        ],
        latex: String.raw`\lim_{x \to a} f\bigl(g(x)\bigr) = f\!\left(\lim_{x \to a} g(x)\right) = f(L)`,
      },
      {
        type: 'paragraph',
        text: String.raw`Polynomials, rational functions (where the denominator is nonzero), $\sin x$, $\cos x$, $e^x$, and $\ln x$ ($x > 0$) are continuous on their entire domains. By composite continuity, for instance, $\lim_{x \to 0} \cos\!\left(\frac{\sin x}{x}\right) = \cos\!\left(\lim_{x \to 0} \frac{\sin x}{x}\right) = \cos(1)$.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Isolated Singularities vs. Outside the Domain',
        body: [
          String.raw`In classical calculus courses (including Mustafa Balcı), we say $\frac{1}{x - 1}$ has an infinite discontinuity at $x = 1$. By contrast, $f(x) = \sqrt{x}$ is not called discontinuous at $x = -2$; it is simply undefined outside its domain $[0, \infty)$, and it is continuous everywhere on $[0, \infty)$.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t4-ex1',
        title: 'Repairing a Removable Hole',
        problem: String.raw`Find the value of $m$ that makes $g(x) = \begin{cases} \frac{x^2 - 4}{x - 2}, & x \ne 2 \\ m, & x = 2 \end{cases}$ continuous everywhere on $\mathbb{R}$.`,
        steps: [
          String.raw`For $x \ne 2$, $g$ is a rational function with nonzero denominator, so it is continuous on $\mathbb{R} \setminus \{2\}$.`,
          String.raw`For continuity at $x = 2$, we require $\lim_{x \to 2} g(x) = g(2)$.`,
          String.raw`Compute the limit: $\lim_{x \to 2} \frac{x^2 - 4}{x - 2} = \lim_{x \to 2} \frac{(x - 2)(x + 2)}{x - 2} = \lim_{x \to 2} (x + 2) = 4$.`,
          String.raw`Since $g(2) = m$, we must set $m = 4$.`,
        ],
        finalAnswer: String.raw`$m = 4$`,
      },
      {
        id: 'ch2-t4-ex2',
        title: 'Classifying Discontinuities of Rational Functions',
        problem: String.raw`Find all points of discontinuity and classify their types for $f(x) = \frac{x + 1}{x^2 - 3x + 2}$ and $h(x) = \frac{x^3 - 1}{x^2 - 1}$.`,
        steps: [
          String.raw`Factor the denominator of $f$: $x^2 - 3x + 2 = (x - 1)(x - 2)$, giving zeros at $x = 1$ and $x = 2$.`,
          String.raw`Because the numerator $x + 1$ is nonzero at both points ($2$ and $3$), the one-sided limits diverge to $\pm\infty$. Both $x = 1$ and $x = 2$ are infinite discontinuities.`,
          String.raw`Factor $h$: $h(x) = \frac{(x - 1)(x^2 + x + 1)}{(x - 1)(x + 1)}$. The denominator vanishes at $x = 1$ and $x = -1$.`,
          String.raw`At $x = 1$, $(x - 1)$ cancels, leaving the finite limit $\lim_{x \to 1} h(x) = \frac{1 + 1 + 1}{1 + 1} = \frac{3}{2}$, while $h(1)$ is undefined: removable discontinuity.`,
          String.raw`At $x = -1$, the denominator is $0$ while the numerator is $1 - 1 + 1 = 1 \ne 0$: infinite discontinuity.`,
        ],
        finalAnswer: String.raw`$f$: $x = 1, 2$ (infinite). $h$: $x = 1$ (removable), $x = -1$ (infinite).`,
      },
      {
        id: 'ch2-t4-ex3',
        title: 'Two-Parameter Piecewise Continuity System',
        problem: String.raw`Find $a$ and $b$ so that $f(x) = \begin{cases} 2\cos x, & x < 0 \\ a\cos x + b, & 0 \le x \le \pi \\ -\sin x, & x > \pi \end{cases}$ is continuous on $\mathbb{R}$.`,
        steps: [
          String.raw`Each piece is continuous on its own interval, so we only check the junctions $x = 0$ and $x = \pi$.`,
          String.raw`Continuity at $x = 0$: $\lim_{x \to 0^-} 2\cos x = f(0) = \lim_{x \to 0^+} (a\cos x + b)$, giving $2 = a + b$.`,
          String.raw`Continuity at $x = \pi$: $\lim_{x \to \pi^-} (a\cos x + b) = f(\pi) = \lim_{x \to \pi^+} (-\sin x)$, giving $-a + b = 0$.`,
          String.raw`Add the two equations: $2b = 2 \implies b = 1$.`,
          String.raw`Substitute back into $a + b = 2$ to get $a = 1$.`,
        ],
        finalAnswer: String.raw`$a = 1,\ b = 1$`,
      },
      {
        id: 'ch2-t4-ex4',
        title: 'Squeezed Oscillation vs. Essential Discontinuity',
        problem: String.raw`Examine continuity at $x = 0$ for $f(x) = \begin{cases} x\sin\!\left(\frac{1}{2x}\right), & x \ne 0 \\ 0, & x = 0 \end{cases}$ and $k(x) = \begin{cases} \sin\!\left(\frac{1}{x}\right), & x \ne 0 \\ 0, & x = 0 \end{cases}$.`,
        steps: [
          String.raw`For $f(x)$ with $x \ne 0$, since $\left|\sin\!\left(\frac{1}{2x}\right)\right| \le 1$, we have $-|x| \le x\sin\!\left(\frac{1}{2x}\right) \le |x|$.`,
          String.raw`Since $\lim_{x \to 0} (-|x|) = \lim_{x \to 0} |x| = 0$, the Squeeze Theorem gives $\lim_{x \to 0} f(x) = 0 = f(0)$, so $f$ is continuous at $x = 0$.`,
          String.raw`For $k(x)$, pick two sequences tending to $0$: $x_n = \frac{1}{2n\pi} \to 0$ gives $k(x_n) = \sin(2n\pi) = 0$.`,
          String.raw`Meanwhile, $y_n = \frac{1}{\frac{\pi}{2} + 2n\pi} \to 0$ gives $k(y_n) = \sin\!\left(\frac{\pi}{2} + 2n\pi\right) = 1$.`,
          String.raw`Because $k(x)$ oscillates endlessly between $-1$ and $1$, $\lim_{x \to 0} k(x)$ does not exist: $k$ has an essential (oscillatory) discontinuity at $x = 0$.`,
        ],
        finalAnswer: String.raw`$f$ is continuous at $x = 0$; $k$ has an essential discontinuity at $x = 0$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t4-q1',
        difficulty: 'Temel',
        prompt: String.raw`Find $a$ so that $f(x) = \begin{cases} x^2 - 1, & x < 3 \\ 2ax, & x \ge 3 \end{cases}$ is continuous everywhere on $\mathbb{R}$.`,
        hint: String.raw`Set the left and right limits at $x = 3$ equal to each other.`,
        answer: String.raw`$a = \frac{4}{3}$`,
        steps: [
          String.raw`Left limit: $\lim_{x \to 3^-} (x^2 - 1) = 9 - 1 = 8$.`,
          String.raw`Right limit and value: $f(3) = \lim_{x \to 3^+} (2ax) = 6a$.`,
          String.raw`Solve $6a = 8 \implies a = \frac{8}{6} = \frac{4}{3}$.`,
        ],
      },
      {
        id: 'ch2-t4-q2',
        difficulty: 'Orta',
        prompt: String.raw`Find and classify all discontinuities of $f(x) = \frac{x^2 - x - 6}{x^2 - 9}$.`,
        hint: String.raw`Factor both numerator and denominator to see which factor cancels.`,
        answer: String.raw`Removable at $x = 3$; infinite at $x = -3$`,
        steps: [
          String.raw`Factor: $f(x) = \frac{(x - 3)(x + 2)}{(x - 3)(x + 3)}$. The denominator vanishes at $x = 3$ and $x = -3$.`,
          String.raw`At $x = 3$, $(x - 3)$ cancels and $\lim_{x \to 3} f(x) = \frac{5}{6}$ is finite: removable discontinuity.`,
          String.raw`At $x = -3$, the denominator is $0$ while the numerator is $-1 \ne 0$: infinite discontinuity.`,
        ],
      },
      {
        id: 'ch2-t4-q3',
        difficulty: 'Orta',
        prompt: String.raw`Find $a$ and $b$ so that $f(x) = \begin{cases} 3x + 1, & x < 1 \\ ax + b, & 1 \le x \le 2 \\ x^2 + 5, & x > 2 \end{cases}$ is continuous on $\mathbb{R}$.`,
        hint: String.raw`Write one linear equation at $x = 1$ and another at $x = 2$.`,
        answer: String.raw`$a = 5,\ b = -1$`,
        steps: [
          String.raw`At $x = 1$: $3(1) + 1 = a(1) + b \implies a + b = 4$.`,
          String.raw`At $x = 2$: $a(2) + b = 2^2 + 5 \implies 2a + b = 9$.`,
          String.raw`Subtract the first equation from the second: $a = 5$.`,
          String.raw`Substitute back: $b = 4 - 5 = -1$.`,
        ],
      },
      {
        id: 'ch2-t4-q4',
        difficulty: 'İleri',
        prompt: String.raw`Is $f(x) = [\![x^2 - 2x]\!]$ continuous at $x = 1$? Justify your answer.`,
        hint: String.raw`Complete the square: $x^2 - 2x = (x - 1)^2 - 1$.`,
        answer: String.raw`Yes, it is continuous at $x = 1$.`,
        steps: [
          String.raw`Evaluate at the point: $f(1) = [\![1 - 2]\!] = [\![-1]\!] = -1$.`,
          String.raw`Complete the square: $x^2 - 2x = (x - 1)^2 - 1$.`,
          String.raw`For all $x \in (0, 2)$ with $x \ne 1$, we have $0 < (x - 1)^2 < 1$, so $-1 < (x - 1)^2 - 1 < 0$.`,
          String.raw`Therefore $[\![x^2 - 2x]\!] = -1$ on both sides of $1$. Hence $\lim_{x \to 1} f(x) = -1 = f(1)$, proving continuity.`,
        ],
      },
    ],
  },
  {
    id: 'ch2-t5',
    chapterId: 'ch2',
    number: '2.5',
    title: 'Continuous Functions on Closed Intervals',
    shortSummary: 'Extreme Value, Bolzano, and Intermediate Value Theorems with root-existence proofs.',
    pdfPages: 'Book pp. 105–107',
    blocks: [
      { type: 'heading', text: '1. Intermediate Value and Bolzano Theorems' },
      {
        type: 'paragraph',
        text: String.raw`A continuous function on a closed, bounded interval $[a, b]$ cannot skip intermediate heights and cannot run off to infinity. The three major theorems of this section let us prove that roots and extreme values must exist—even when no closed-form algebraic solution is possible.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Intermediate Value Theorem — IVT (Theorem 2.6)',
        body: [
          String.raw`Let $f$ be continuous on the closed interval $[a, b]$. If $p$ is any real number strictly between $f(a)$ and $f(b)$, then there exists at least one $c \in [a, b]$ such that $f(c) = p$.`,
          String.raw`Note: IVT guarantees "at least one" such $c$, not uniqueness—the graph may cross level $p$ several times.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Bolzano Theorem (Theorem 2.7)',
        body: [
          String.raw`Setting $p = 0$ in the IVT yields Bolzano's Theorem: if $f$ is continuous on $[a, b]$ and $f(a)$ and $f(b)$ have opposite signs ($f(a) \cdot f(b) < 0$), then there is at least one root $c \in (a, b)$ with $f(c) = 0$.`,
        ],
        latex: String.raw`f \in C([a, b]) \ \text{and}\ f(a)\cdot f(b) < 0 \implies \exists c \in (a, b):\ f(c) = 0`,
      },
      {
        type: 'diagram',
        diagramId: 'bolzano-ivt',
        caption: String.raw`A continuous curve on $[a, b]$ moving from $f(a)$ to $f(b)$ must cross every intermediate level $p$ (and the $x$-axis when $p = 0$) at least once.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Why Continuity Cannot Be Dropped',
        body: [
          String.raw`For $f(x) = \frac{1}{x}$ on $[-1, 1]$, we have $f(-1) = -1 < 0$ and $f(1) = 1 > 0$, yet $f(x)$ is never zero. This does not contradict Bolzano's Theorem because $f$ fails to be continuous at $x = 0$.`,
        ],
      },
      { type: 'heading', text: '2. Weierstrass Extreme Value Theorem' },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Weierstrass Boundedness & Extreme Value Theorem (Theorems 2.8–2.9)',
        body: [
          String.raw`Every continuous function $f: [a, b] \to \mathbb{R}$ on a closed, bounded interval is bounded and attains both an absolute maximum $M = f(p)$ and an absolute minimum $m = f(r)$ somewhere in $[a, b]$.`,
          String.raw`Candidate points are the endpoints $a, b$ together with any interior local extrema $c_1, \dots, c_n$: the largest of $\{f(a), f(c_1), \dots, f(c_n), f(b)\}$ is the absolute maximum, and the smallest is the absolute minimum.`,
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`Dropping "closed" breaks the guarantee. On the open interval $(0, 1)$, $f(x) = \frac{1}{x}$ is continuous yet unbounded, with no maximum at all. Even a bounded continuous function like $f(x) = x$ on $(0, 1)$ attains neither a minimum nor a maximum inside $(0, 1)$ because the endpoints $0$ and $1$ are missing.`,
      },
      { type: 'heading', text: '3. Root Existence and Odd-Degree Polynomials' },
      {
        type: 'paragraph',
        text: String.raw`Beyond locating roots of specific equations, Bolzano's Theorem proves a sweeping structural fact about polynomials:`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Every Odd-Degree Polynomial Has a Real Root',
        body: [
          String.raw`Every polynomial $P(x) = a_n x^n + \dots + a_0$ with real coefficients, $a_n \ne 0$, and odd degree $n$ has at least one real root.`,
          String.raw`Proof sketch: assume $a_n > 0$ (otherwise consider $-P(x)$). Since $n$ is odd, $\lim_{x \to +\infty} P(x) = +\infty$ and $\lim_{x \to -\infty} P(x) = -\infty$. Hence there exist numbers $a < b$ with $P(a) < 0$ and $P(b) > 0$. Because $P$ is continuous on $[a, b]$, Bolzano's Theorem yields a root $c \in (a, b)$.`,
        ],
      },
      {
        type: 'table',
        caption: 'Comparison of the three closed-interval continuity theorems',
        headers: ['Theorem', 'Hypotheses', 'Guarantee', 'Failure Example'],
        rows: [
          [
            'Weierstrass EVT',
            String.raw`$f \in C([a, b])$`,
            String.raw`Absolute min & max attained on $[a, b]$`,
            String.raw`$f(x) = 1/x$ on $(0, 1)$ is unbounded`,
          ],
          [
            'Intermediate Value (IVT)',
            String.raw`$f \in C([a, b])$, $p$ between`,
            String.raw`$\exists c \in [a, b]$: $f(c) = p$`,
            String.raw`Jump discontinuity can skip $p$`,
          ],
          [
            'Bolzano',
            String.raw`$f \in C([a, b])$, $f(a)f(b) < 0$`,
            String.raw`$\exists c \in (a, b)$: $f(c) = 0$`,
            String.raw`$f(x) = 1/x$ on $[-1, 1]$ has no root`,
          ],
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`Application note: in numerical analysis, the bisection method relies directly on Bolzano's Theorem. By testing the midpoint $m = \frac{a + b}{2}$ and keeping the subinterval where the sign change persists, a root can be narrowed down to any desired tolerance.`,
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t5-ex1',
        title: 'Proving a Cubic Has a Root in (0, 1)',
        problem: String.raw`Show that $x^3 + x^2 - 1 = 0$ has at least one real root in $(0, 1)$.`,
        steps: [
          String.raw`Define $f(x) = x^3 + x^2 - 1$.`,
          String.raw`As a polynomial, $f$ is continuous everywhere, hence continuous on the closed interval $[0, 1]$.`,
          String.raw`Check the endpoint signs: $f(0) = 0 + 0 - 1 = -1 < 0$ and $f(1) = 1 + 1 - 1 = 1 > 0$.`,
          String.raw`Since $f(0) \cdot f(1) = -1 < 0$, Bolzano's Theorem guarantees at least one $c \in (0, 1)$ such that $f(c) = 0$.`,
        ],
        finalAnswer: String.raw`There is at least one real root in $(0, 1)$.`,
      },
      {
        id: 'ch2-t5-ex2',
        title: 'Locating Three Distinct Roots via Sign Changes',
        problem: String.raw`Show that $x^3 - 4x + 1 = 0$ has at least three distinct real roots.`,
        steps: [
          String.raw`Let $f(x) = x^3 - 4x + 1$, which is a polynomial and thus continuous on all of $\mathbb{R}$.`,
          String.raw`Evaluate at convenient integers: $f(-3) = -27 + 12 + 1 = -14 < 0$, $f(-2) = -8 + 8 + 1 = 1 > 0$.`,
          String.raw`Continue: $f(0) = 1 > 0$, $f(1) = 1 - 4 + 1 = -2 < 0$, $f(2) = 8 - 8 + 1 = 1 > 0$.`,
          String.raw`Apply Bolzano's Theorem to each sign change: one root in $(-3, -2)$, one in $(0, 1)$, and one in $(1, 2)$.`,
          String.raw`Because these three open intervals are disjoint, the equation has at least three (in fact, exactly three) distinct real roots.`,
        ],
        finalAnswer: String.raw`Three distinct real roots lie in $(-3, -2)$, $(0, 1)$, and $(1, 2)$.`,
      },
      {
        id: 'ch2-t5-ex3',
        title: 'Absolute Extrema of a Piecewise Function on [−3, 3]',
        problem: String.raw`Find the absolute minimum and maximum of $f(x) = \begin{cases} -x, & -3 \le x < -1 \\ x + 2, & -1 \le x < 0 \\ 2(x - 1)^2, & 0 \le x \le 3 \end{cases}$ on $[-3, 3]$.`,
        steps: [
          String.raw`Verify continuity on $[-3, 3]$: at $x = -1$, left limit $-(-1) = 1 = f(-1)$; at $x = 0$, left limit $0 + 2 = 2 = f(0)$. So $f$ is continuous on $[-3, 3]$.`,
          String.raw`By the Extreme Value Theorem, both absolute extrema are attained. Evaluate endpoints, junctions, and interior turning points.`,
          String.raw`Endpoints: $f(-3) = 3$ and $f(3) = 2(3 - 1)^2 = 8$.`,
          String.raw`Interior candidates: $f(-1) = 1$, $f(0) = 2$, and the parabola vertex $f(1) = 0$ (since $2(x - 1)^2 \ge 0$).`,
          String.raw`Comparing $\{3, 1, 2, 0, 8\}$, the absolute minimum is $0$ (at $x = 1$) and the absolute maximum is $8$ (at $x = 3$).`,
        ],
        finalAnswer: String.raw`Absolute minimum $f(1) = 0$; absolute maximum $f(3) = 8$.`,
      },
      {
        id: 'ch2-t5-ex4',
        title: 'Proving the Fixed-Point Property on [0, 1]',
        problem: String.raw`Prove that every continuous function $f: [0, 1] \to [0, 1]$ has at least one fixed point $c \in [0, 1]$ satisfying $f(c) = c$.`,
        steps: [
          String.raw`Define the auxiliary function $g(x) = f(x) - x$. Since both $f(x)$ and $x$ are continuous, $g$ is continuous on $[0, 1]$.`,
          String.raw`Because the codomain of $f$ is $[0, 1]$, we know $0 \le f(x) \le 1$ for all $x \in [0, 1]$.`,
          String.raw`Evaluate at the endpoints: $g(0) = f(0) - 0 = f(0) \ge 0$, and $g(1) = f(1) - 1 \le 0$.`,
          String.raw`If $g(0) = 0$ then $c = 0$ works; if $g(1) = 0$ then $c = 1$ works.`,
          String.raw`Otherwise $g(0) > 0$ and $g(1) < 0$, so Bolzano's Theorem guarantees some $c \in (0, 1)$ with $g(c) = 0$, i.e., $f(c) = c$.`,
        ],
        finalAnswer: String.raw`There exists at least one $c \in [0, 1]$ with $f(c) = c$ (proved).`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t5-q1',
        difficulty: 'Temel',
        prompt: String.raw`Use Bolzano's Theorem to prove that $x^5 + x - 3 = 0$ has at least one real root in $(1, 2)$.`,
        hint: String.raw`Compare the signs of $f(1)$ and $f(2)$.`,
        answer: String.raw`Since $f(1) = -1 < 0$ and $f(2) = 31 > 0$, a root exists in $(1, 2)$.`,
        steps: [
          String.raw`The polynomial $f(x) = x^5 + x - 3$ is continuous on $[1, 2]$.`,
          String.raw`$f(1) = 1 + 1 - 3 = -1 < 0$.`,
          String.raw`$f(2) = 32 + 2 - 3 = 31 > 0$.`,
          String.raw`By continuity and the opposite endpoint signs, Bolzano's Theorem guarantees a root in $(1, 2)$.`,
        ],
      },
      {
        id: 'ch2-t5-q2',
        difficulty: 'Orta',
        prompt: String.raw`Find the absolute minimum and absolute maximum of $f(x) = x^2 - 4x + 5$ on $[-1, 3]$.`,
        hint: String.raw`Complete the square to $(x - 2)^2 + 1$ and compare the vertex with the endpoints.`,
        answer: String.raw`Absolute min $f(2) = 1$; absolute max $f(-1) = 10$`,
        steps: [
          String.raw`$f(x) = (x - 2)^2 + 1$ is a polynomial, hence continuous on $[-1, 3]$.`,
          String.raw`The vertex $x = 2$ lies inside $[-1, 3]$, giving $f(2) = 1$.`,
          String.raw`Evaluate the endpoints: $f(-1) = (-3)^2 + 1 = 10$ and $f(3) = 1^2 + 1 = 2$.`,
          String.raw`From $\{1, 2, 10\}$, the absolute minimum is $1$ (at $x = 2$) and the absolute maximum is $10$ (at $x = -1$).`,
        ],
      },
      {
        id: 'ch2-t5-q3',
        difficulty: 'İleri',
        prompt: String.raw`Prove that $x = \cos x$ has at least one solution in $\left(0, \frac{\pi}{2}\right)$.`,
        hint: String.raw`Define $g(x) = x - \cos x$ and apply Bolzano's Theorem.`,
        answer: String.raw`Since $g(0) = -1 < 0$ and $g(\pi/2) = \pi/2 > 0$, a solution exists in $(0, \pi/2)$.`,
        steps: [
          String.raw`Rewrite the equation as $g(x) = x - \cos x = 0$.`,
          String.raw`Both $x$ and $\cos x$ are continuous, so $g$ is continuous on $\left[0, \frac{\pi}{2}\right]$.`,
          String.raw`Check endpoints: $g(0) = 0 - \cos 0 = -1 < 0$ and $g\!\left(\frac{\pi}{2}\right) = \frac{\pi}{2} - \cos\!\left(\frac{\pi}{2}\right) = \frac{\pi}{2} > 0$.`,
          String.raw`By Bolzano's Theorem, there exists $c \in \left(0, \frac{\pi}{2}\right)$ such that $g(c) = 0$, i.e., $c = \cos c$.`,
        ],
      },
    ],
  },
];
