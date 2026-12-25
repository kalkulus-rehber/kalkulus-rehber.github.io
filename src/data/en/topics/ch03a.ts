import type { TopicContent } from '../../../types/curriculum';

export const CH03A_TOPICS_EN: TopicContent[] = [
  {
    id: 'ch3-t1',
    chapterId: 'ch3',
    number: '3.1',
    title: 'The Derivative Concept',
    shortSummary:
      'Difference quotient, tangent slope, one-sided derivatives, and differentiability vs continuity.',
    pdfPages: 'Book pp. 113–116',
    blocks: [
      {
        type: 'heading',
        text: 'From Average Change to Instantaneous Rate of Change',
      },
      {
        type: 'paragraph',
        text: String.raw`Knowing that a car traveled 160 km in 2 hours tells you its average speed was 80 km/h, not what the speedometer read at any single instant. The derivative was built to measure exactly that "right now" rate of change. Instantaneous velocity and acceleration in physics, tangent slope in geometry, reaction rate in chemistry, and marginal cost in economics all rest on the same limit idea.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Let $y = f(x)$ be defined on a neighborhood of $a$. Moving the input from $a$ to $x = a + h$ (where $h = \Delta x$ is the increment) changes the output by $\Delta y = f(a+h) - f(a)$. Dividing output change by input change gives the average rate of change (difference quotient):`,
      },
      {
        type: 'formula',
        latex: String.raw`\frac{\Delta y}{\Delta x} = \frac{f(a+h) - f(a)}{h} = \frac{f(x) - f(a)}{x - a}`,
        caption: String.raw`Slope of the secant line through $P(a, f(a))$ and $Q(a+h, f(a+h))$`,
      },
      {
        type: 'paragraph',
        text: String.raw`For the linear function $f(x) = 2x + 3$, we get $\frac{f(x+h)-f(x)}{h} = \frac{2h}{h} = 2$, constant everywhere because a line has a single slope. For the parabola $g(x) = x^2$, however, $\frac{g(x+h)-g(x)}{h} = \frac{2xh + h^2}{h} = 2x + h$, which depends on both the point $x$ and the step $h$. As $h \to 0$, the point $Q$ slides along the curve toward $P$, secant lines rotate into the tangent line, and $2x + h \to 2x$ gives the instantaneous slope.`,
      },
      {
        type: 'diagram',
        diagramId: 'secant-to-tangent-and-corner',
        caption: String.raw`Left: secant lines approaching the tangent as $h \to 0$. Right: on $f(x) = |x|$ at $x = 0$, the left and right slopes disagree.`,
      },
      {
        type: 'heading',
        text: 'Limit Definition and Notation',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: String.raw`Definition 3.1 — Derivative at a Point`,
        body: [
          String.raw`Let $A \subset \mathbb{R}$, $a \in A$ (containing an open neighborhood of $a$), and $f : A \to \mathbb{R}$. If either of the equivalent finite limits below exists, then $f$ is differentiable at $a$, and that limit is called the derivative of $f$ at $a$.`,
          String.raw`Common notations include $f'(a)$, $\left.\dfrac{df}{dx}\right|_{x=a}$, $\left.\dfrac{dy}{dx}\right|_{x=a}$, and $Df(a)$. When $f'(a)$ exists, the tangent line to $y = f(x)$ at $(a, f(a))$ is $y - f(a) = f'(a)(x - a)$.`,
        ],
        latex: String.raw`f'(a) = \lim_{x \to a} \frac{f(x) - f(a)}{x - a} = \lim_{h \to 0} \frac{f(a+h) - f(a)}{h}`,
      },
      {
        type: 'paragraph',
        text: String.raw`The second form comes from substituting $x = a + h$ into the first; $x \to a$ corresponds to $h \to 0$. The $x \to a$ form often makes polynomial factoring easier, while the $h \to 0$ form shines in trigonometric sum-identity derivations and general rule proofs. Viewing $f'$ as a function of $x$ produces the derivative function $f'(x)$.`,
      },
      {
        type: 'heading',
        text: 'One-Sided Derivatives',
      },
      {
        type: 'paragraph',
        text: String.raw`For piecewise, absolute value, and floor functions, different formulas act on the left and right of $a$. We therefore examine the difference quotient from each side separately:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
f'_+(a) &= \lim_{x \to a^+} \frac{f(x) - f(a)}{x - a} = \lim_{h \to 0^+} \frac{f(a+h) - f(a)}{h} && \text{(right-hand derivative)} \\[6pt]
f'_-(a) &= \lim_{x \to a^-} \frac{f(x) - f(a)}{x - a} = \lim_{h \to 0^-} \frac{f(a+h) - f(a)}{h} && \text{(left-hand derivative)}
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: String.raw`Theorem 3.1 — Existence Criterion`,
        body: [
          String.raw`A function $f$ is differentiable at $a$ if and only if both one-sided derivatives $f'_+(a)$ and $f'_-(a)$ exist finitely and agree: $f'_+(a) = f'_-(a)$.`,
          String.raw`Geometrically, the graph approaches $(a, f(a))$ from both sides with the same finite tangent slope — no sharp corner and no vertical tangent.`,
        ],
      },
      {
        type: 'heading',
        text: 'Differentiability and Continuity',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: String.raw`Theorem 3.2 — Differentiability Implies Continuity`,
        body: [
          String.raw`If $f : A \to \mathbb{R}$ is differentiable at $a \in A$, then $f$ is continuous at $a$.`,
          String.raw`Contrapositive (Corollary 3.1): If $f$ is discontinuous at $a$, then $f$ cannot be differentiable at $a$.`,
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`The proof is short and illuminating. Define $g(x) = \dfrac{f(x) - f(a)}{x - a}$ for $x \neq a$. Since $f$ is differentiable at $a$, the finite limit $\lim_{x \to a} g(x) = f'(a)$ exists. For every $x \neq a$, we can rewrite $f(x) - f(a) = (x - a)\,g(x)$ and take the limit as $x \to a$:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\lim_{x \to a} \bigl(f(x) - f(a)\bigr) &= \lim_{x \to a} \left[(x - a)\,\frac{f(x) - f(a)}{x - a}\right] \\
&= \left(\lim_{x \to a} (x - a)\right) \cdot \left(\lim_{x \to a} \frac{f(x) - f(a)}{x - a}\right) \\
&= 0 \cdot f'(a) = 0
\end{aligned}`,
        caption: String.raw`Therefore $\lim_{x \to a} f(x) = f(a)$, which is the definition of continuity at $a$.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Does the converse hold? No: continuity does not guarantee differentiability. Below are the three classic failure modes alongside two subtle functions where the derivative actually does exist:`,
      },
      {
        type: 'table',
        headers: ['Function', 'Point', 'Continuous?', 'Differentiable?', 'Reason'],
        rows: [
          [String.raw`$f(x) = |x|$`, String.raw`$x = 0$`, 'Yes', 'No', String.raw`Sharp corner: $f'_+(0) = 1 \neq -1 = f'_-(0)$`],
          [String.raw`$f(x) = \sqrt[3]{x}$`, String.raw`$x = 0$`, 'Yes', 'No', String.raw`Vertical tangent: $\lim_{x \to 0} \frac{x^{1/3}}{x} = \lim_{x \to 0} x^{-2/3} = +\infty$`],
          [String.raw`$f(x) = [\![x]\!]$`, String.raw`$x = 2$`, 'No', 'No', String.raw`Jump discontinuity: $f'_+(2) = 0$, $f'_-(2) = +\infty$`],
          [String.raw`$f(x) = x|x|$`, String.raw`$x = 0$`, 'Yes', String.raw`Yes ($0$)`, String.raw`$\frac{x|x|}{x} = |x| \to 0$; factor $x$ smooths the corner`],
          [String.raw`$f(x) = x^2\sin\!\left(\frac{1}{x}\right),\ f(0)=0$`, String.raw`$x = 0$`, 'Yes', String.raw`Yes ($0$)`, String.raw`$x\sin(1/x) \to 0$ by the Squeeze Theorem`],
        ],
        caption: String.raw`Key examples contrasting continuity and differentiability.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Common Pitfall: Assuming Absolute Value Kills Differentiability',
        body: [
          String.raw`Because $|x|$ fails to be differentiable at $x = 0$, students often assume $x|x|$ or $|x|^3$ also fails. Extra factors vanishing at $x = 0$ can flatten the corner completely. Always test the one-sided difference quotients directly.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t1-we1',
        title: String.raw`Derivative from Definition and Tangent Line: $f(x) = x^3 + 2x$`,
        problem: String.raw`Compute the derivative of $f(x) = x^3 + 2x$ at $a = 1$ from the limit definition and write the equation of the tangent line there.`,
        steps: [
          String.raw`First compute $f(1) = 1^3 + 2(1) = 3$, then set up $f'(1) = \lim_{x \to 1} \frac{f(x) - f(1)}{x - 1} = \lim_{x \to 1} \frac{x^3 + 2x - 3}{x - 1}$.`,
          String.raw`Since $x = 1$ makes both numerator and denominator $0$, factor the numerator by polynomial division: $x^3 + 2x - 3 = (x - 1)(x^2 + x + 3)$. (Check: $(x-1)(x^2+x+3) = x^3 + x^2 + 3x - x^2 - x - 3 = x^3 + 2x - 3$.)`,
          String.raw`Cancel $(x - 1)$ for $x \neq 1$ and evaluate: $f'(1) = \lim_{x \to 1} (x^2 + x + 3) = 1 + 1 + 3 = 5$.`,
          String.raw`The curve passes through $(1, 3)$ with slope $m = f'(1) = 5$. By point-slope form, $y - 3 = 5(x - 1)$, i.e., $y = 5x - 2$.`,
        ],
        finalAnswer: String.raw`$f'(1) = 5$, tangent line: $y = 5x - 2$`,
      },
      {
        id: 'ch3-t1-we2',
        title: String.raw`Comparing Two Continuous Functions: $x|x|$ and $x[\![x]\!]$`,
        problem: String.raw`Determine whether $f(x) = x|x|$ and $g(x) = x[\![x]\!]$ are continuous and differentiable at $x = 0$.`,
        steps: [
          String.raw`For $f$: $f(0) = 0$ and $\lim_{x \to 0} x|x| = 0$, so $f$ is continuous. Its difference quotient is $\lim_{x \to 0} \frac{x|x| - 0}{x - 0} = \lim_{x \to 0} |x| = 0$. Both sides agree, so $f'(0) = 0$.`,
          String.raw`Continuity of $g$: $g(0) = 0$. As $x \to 0^+$, $[\![x]\!] = 0$ so $g(x) = 0 \to 0$; as $x \to 0^-$, $[\![x]\!] = -1$ so $g(x) = -x \to 0$. Thus $g$ is continuous at $0$.`,
          String.raw`Right derivative of $g$: $g'_+(0) = \lim_{x \to 0^+} \frac{x[\![x]\!] - 0}{x - 0} = \lim_{x \to 0^+} [\![x]\!] = \lim_{x \to 0^+} 0 = 0$.`,
          String.raw`Left derivative of $g$: $g'_-(0) = \lim_{x \to 0^-} \frac{x[\![x]\!] - 0}{x - 0} = \lim_{x \to 0^-} [\![x]\!] = \lim_{x \to 0^-} (-1) = -1$.`,
          String.raw`Because $g'_+(0) = 0 \neq -1 = g'_-(0)$, $g$ is continuous yet not differentiable at $x = 0$.`,
        ],
        finalAnswer: String.raw`$f$ is continuous with $f'(0) = 0$; $g$ is continuous but $g'(0)$ does not exist.`,
      },
      {
        id: 'ch3-t1-we3',
        title: String.raw`Derivative via the Squeeze Theorem: $x^2 \sin(1/x)$`,
        problem: String.raw`Find $f'(0)$ for $f(x) = \begin{cases} x^2 \sin(1/x), & x \neq 0 \\ 0, & x = 0 \end{cases}$.`,
        steps: [
          String.raw`Apply the limit definition directly at $a = 0$: $f'(0) = \lim_{x \to 0} \frac{f(x) - f(0)}{x - 0} = \lim_{x \to 0} \frac{x^2\sin(1/x) - 0}{x} = \lim_{x \to 0} x\sin\!\left(\frac{1}{x}\right)$.`,
          String.raw`We cannot split this with the product limit law because $\lim_{x \to 0} \sin(1/x)$ does not exist.`,
          String.raw`Instead use $|\sin(1/x)| \le 1$ for all $x \neq 0$: $0 \le \left|x\sin\!\left(\frac{1}{x}\right)\right| \le |x|$, i.e., $-|x| \le x\sin\!\left(\frac{1}{x}\right) \le |x|$.`,
          String.raw`Since $\lim_{x \to 0} (-|x|) = \lim_{x \to 0} |x| = 0$, the Squeeze Theorem gives $\lim_{x \to 0} x\sin(1/x) = 0$. Hence $f'(0) = 0$ (and $f$ is continuous at $0$).`,
        ],
        finalAnswer: String.raw`$f'(0) = 0$`,
      },
      {
        id: 'ch3-t1-we4',
        title: String.raw`Symmetric and Scaled Difference Quotients`,
        problem: String.raw`Given that $f$ is differentiable at $x = 1$ with $f'(1) = 3$, evaluate $\lim_{h \to 0} \frac{f(1+h) - f(1-h)}{h}$ and $\lim_{h \to 0} \frac{f(1+3h) - f(1)}{h}$.`,
        steps: [
          String.raw`Add and subtract $f(1)$ in the first numerator: $\frac{f(1+h) - f(1-h)}{h} = \frac{f(1+h) - f(1)}{h} + \frac{f(1) - f(1-h)}{h}$.`,
          String.raw`The first limit is $f'(1)$ directly. In the second fraction substitute $u = -h$ ($u \to 0$ as $h \to 0$): $\frac{f(1) - f(1+u)}{-u} = \frac{f(1+u) - f(1)}{u} \to f'(1)$.`,
          String.raw`Watch the sign: carelessly writing $\frac{f(1-h)-f(1)}{h} \to f'(1)$ gives the wrong answer $0$. The true value is $f'(1) + f'(1) = 2f'(1) = 2(3) = 6$.`,
          String.raw`For the second limit, multiply top and bottom by $3$: $\lim_{h \to 0} 3 \cdot \frac{f(1+3h) - f(1)}{3h}$. Setting $v = 3h \to 0$ yields $3f'(1) = 3(3) = 9$.`,
        ],
        finalAnswer: String.raw`$6$ and $9$`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t1-q1',
        difficulty: 'Temel',
        prompt: String.raw`Find the derivative of $f(x) = \sqrt{x}$ at $a = 4$ using the limit definition.`,
        hint: String.raw`Factor the denominator of $\frac{\sqrt{x} - 2}{x - 4}$ as $(\sqrt{x} - 2)(\sqrt{x} + 2)$.`,
        answer: String.raw`$f'(4) = \frac{1}{4}$`,
        steps: [
          String.raw`Write $f'(4) = \lim_{x \to 4} \frac{\sqrt{x} - \sqrt{4}}{x - 4} = \lim_{x \to 4} \frac{\sqrt{x} - 2}{x - 4}$.`,
          String.raw`Factor the denominator as a difference of squares: $x - 4 = (\sqrt{x} - 2)(\sqrt{x} + 2)$.`,
          String.raw`Cancel $(\sqrt{x} - 2)$ and take the limit: $\lim_{x \to 4} \frac{1}{\sqrt{x} + 2} = \frac{1}{2 + 2} = \frac{1}{4}$.`,
        ],
      },
      {
        id: 'ch3-t1-q2',
        difficulty: 'Temel',
        prompt: String.raw`Determine whether $f(x) = |x - 3|$ is continuous and differentiable at $x = 3$, justifying your answer.`,
        hint: String.raw`Remove the absolute value separately for $x > 3$ and $x < 3$, then compare the one-sided derivatives.`,
        answer: String.raw`Continuous, but not differentiable at $x = 3$.`,
        steps: [
          String.raw`Since $f(3) = 0 = \lim_{x \to 3} |x - 3|$, the function is continuous at $x = 3$.`,
          String.raw`Right derivative: $f'_+(3) = \lim_{x \to 3^+} \frac{|x-3|}{x-3} = \lim_{x \to 3^+} \frac{x-3}{x-3} = 1$.`,
          String.raw`Left derivative: $f'_-(3) = \lim_{x \to 3^-} \frac{|x-3|}{x-3} = \lim_{x \to 3^-} \frac{-(x-3)}{x-3} = -1$.`,
          String.raw`Because $f'_+(3) \neq f'_-(3)$, the derivative does not exist at the corner $x = 3$.`,
        ],
      },
      {
        id: 'ch3-t1-q3',
        difficulty: 'Orta',
        prompt: String.raw`Compute $f'(1)$ for $f(x) = x^5$ using the limit definition.`,
        hint: String.raw`Use the factorization $x^5 - 1 = (x - 1)(x^4 + x^3 + x^2 + x + 1)$.`,
        answer: String.raw`$f'(1) = 5$`,
        steps: [
          String.raw`Write $f'(1) = \lim_{x \to 1} \frac{x^5 - 1}{x - 1}$.`,
          String.raw`Factor and cancel $(x - 1)$: $\lim_{x \to 1} (x^4 + x^3 + x^2 + x + 1)$.`,
          String.raw`Substitute $x = 1$: $1 + 1 + 1 + 1 + 1 = 5$.`,
        ],
      },
      {
        id: 'ch3-t1-q4',
        difficulty: 'Orta',
        prompt: String.raw`Find $f'(0)$ (if it exists) for $f(x) = [\![x^2]\!]$.`,
        hint: String.raw`Track where $x^2$ lies when $-1 < x < 1$.`,
        answer: String.raw`$f'(0) = 0$`,
        steps: [
          String.raw`Note $f(0) = [\![0]\!] = 0$.`,
          String.raw`For every $x$ in the punctured neighborhood $(-1, 1)\setminus\{0\}$, we have $0 < x^2 < 1$, so $[\![x^2]\!] = 0$.`,
          String.raw`Therefore $f'(0) = \lim_{x \to 0} \frac{[\![x^2]\!] - 0}{x - 0} = \lim_{x \to 0} \frac{0}{x} = \lim_{x \to 0} 0 = 0$.`,
        ],
      },
      {
        id: 'ch3-t1-q5',
        difficulty: 'İleri',
        prompt: String.raw`Suppose $g$ satisfies $g(0) = g'(0) = 0$. Show that $f(x) = \begin{cases} g(x)\cos(1/x), & x \neq 0 \\ 0, & x = 0 \end{cases}$ is differentiable at $x = 0$ and $f'(0) = 0$.`,
        hint: String.raw`Bound $\left|\frac{f(x) - f(0)}{x}\right|$ above using $|\cos(1/x)| \le 1$.`,
        answer: String.raw`$f'(0) = 0$`,
        steps: [
          String.raw`For $x \neq 0$, write the difference quotient: $\frac{f(x) - f(0)}{x - 0} = \frac{g(x)\cos(1/x)}{x}$.`,
          String.raw`Apply absolute value and $|\cos(1/x)| \le 1$: $0 \le \left|\frac{g(x)\cos(1/x)}{x}\right| \le \left|\frac{g(x)}{x}\right| = \left|\frac{g(x) - g(0)}{x - 0}\right|$.`,
          String.raw`Since $g$ is differentiable at $0$ with $g'(0) = 0$, we have $\lim_{x \to 0} \left|\frac{g(x) - g(0)}{x - 0}\right| = |g'(0)| = 0$.`,
          String.raw`By the Squeeze Theorem, $\lim_{x \to 0} \frac{f(x) - f(0)}{x - 0} = 0$, hence $f'(0) = 0$.`,
        ],
      },
    ],
  },
  {
    id: 'ch3-t2',
    chapterId: 'ch3',
    number: '3.2',
    title: 'Differentiation Rules and the Chain Rule',
    shortSummary:
      'Derivations of power, sum, product, quotient rules, and the chain rule for compositions.',
    pdfPages: 'Book pp. 116–122',
    blocks: [
      {
        type: 'heading',
        text: 'Deriving the Core Rules from First Principles',
      },
      {
        type: 'paragraph',
        text: String.raw`Evaluating a limit from scratch for every function would be painfully slow. Instead, we derive a small kit of structural rules once from the limit definition and combine them freely. Let us inspect the algebra behind each rule.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: String.raw`Constant, Power, and Linearity Rules (Theorems 3.3–3.6)`,
        body: [
          String.raw`For a constant $c$, natural number $n \in \mathbb{N}$, and functions $f, g$ differentiable at $x$:`,
        ],
        latex: String.raw`\begin{aligned}
(c)' &= 0 & (x^n)' &= n x^{n-1} \\
[c f(x)]' &= c f'(x) & [f(x) \pm g(x)]' &= f'(x) \pm g'(x)
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`For a constant function, $\lim_{h \to 0} \frac{c - c}{h} = \lim_{h \to 0} 0 = 0$. For the power rule, apply the identity $a^n - b^n = (a - b)(a^{n-1} + a^{n-2}b + \cdots + b^{n-1})$ with $a = x + h$ and $b = x$:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(x^n)' &= \lim_{h \to 0} \frac{(x+h)^n - x^n}{h} \\
&= \lim_{h \to 0} \frac{\bigl[(x+h) - x\bigr]\bigl[(x+h)^{n-1} + (x+h)^{n-2}x + \cdots + x^{n-1}\bigr]}{h} \\
&= \lim_{h \to 0} \bigl[(x+h)^{n-1} + (x+h)^{n-2}x + \cdots + x^{n-1}\bigr] \\
&= \underbrace{x^{n-1} + x^{n-1} + \cdots + x^{n-1}}_{n \text{ terms}} = n x^{n-1}
\end{aligned}`,
        caption: String.raw`We will extend this power rule to negative integers right after proving the quotient rule.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Constant-multiple and sum rules follow directly from linearity of limits: $\lim_{h \to 0} \frac{cf(x+h)-cf(x)}{h} = c\lim_{h \to 0}\frac{f(x+h)-f(x)}{h} = cf'(x)$ and $\lim_{h \to 0} \frac{[f(x+h)+g(x+h)]-[f(x)+g(x)]}{h} = f'(x) + g'(x)$. Combining them (Corollary 3.2) yields $[af(x) + bg(x)]' = af'(x) + bg'(x)$, letting us differentiate any polynomial term by term.`,
      },
      {
        type: 'heading',
        text: 'The Product Rule and the Add-and-Subtract Trick',
      },
      {
        type: 'paragraph',
        text: String.raw`The derivative of a product is not the product of derivatives: $(x \cdot x)' = (x^2)' = 2x$, whereas $x' \cdot x' = 1 \cdot 1 = 1$. To separate the change in $f$ from the change in $g$, insert $-f(x)g(x+h) + f(x)g(x+h)$ into the numerator:`,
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
        caption: String.raw`The final step uses continuity of $g$ at $x$ (guaranteed by differentiability): $\lim_{h \to 0} g(x+h) = g(x)$.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: String.raw`Theorem 3.7 — Product Rule`,
        body: [
          String.raw`If $f$ and $g$ are differentiable at $x$, then $f \cdot g$ is differentiable at $x$ and $[f(x)g(x)]' = f'(x)g(x) + f(x)g'(x)$.`,
          String.raw`Applying the rule twice gives the triple product rule: $(fgh)' = f'gh + fg'h + fgh'$.`,
        ],
      },
      {
        type: 'heading',
        text: 'The Quotient Rule and Negative Integer Powers',
      },
      {
        type: 'paragraph',
        text: String.raw`For $g(x) \neq 0$, combine the fractions in the difference quotient of $f/g$. The denominator becomes $h\,g(x)g(x+h)$; by continuity of $g$, $g(x)g(x+h) \to g^2(x) \neq 0$ as $h \to 0$. In the numerator, add and subtract $f(x)g(x)$:`,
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
        title: String.raw`Theorem 3.9 — Quotient Rule`,
        body: [
          String.raw`If $f$ and $g$ are differentiable at $x$ and $g(x) \neq 0$, then $f/g$ is differentiable at $x$.`,
          String.raw`Immediate corollary: for $n \in \mathbb{N}$ and $x \neq 0$, $(x^{-n})' = (1/x^n)' = \frac{0 \cdot x^n - 1 \cdot n x^{n-1}}{x^{2n}} = -n x^{-n-1}$. Thus $(x^k)' = kx^{k-1}$ holds for every integer $k \in \mathbb{Z}$ (and later we will extend it to all real exponents via logarithmic differentiation).`,
        ],
        latex: String.raw`\left[\frac{f(x)}{g(x)}\right]' = \frac{f'(x)g(x) - f(x)g'(x)}{[g(x)]^2} \qquad (g(x) \neq 0)`,
      },
      {
        type: 'heading',
        text: 'The Chain Rule: Outer and Inner Layers',
      },
      {
        type: 'paragraph',
        text: String.raw`From the product rule, $([f(x)]^2)' = 2f(x)f'(x)$ and $([f(x)]^3)' = 3[f(x)]^2f'(x)$. Setting $u = f(x)$ and $y = u^n$, we recognize the product $\frac{dy}{du} \cdot \frac{du}{dx}$. Intuitively, if a unit change in $x$ changes $u$ by $du/dx$, and a unit change in $u$ changes $y$ by $dy/du$, then the combined rate of change of $y$ with respect to $x$ is their product.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: String.raw`Theorem 3.8 — Chain Rule`,
        body: [
          String.raw`If $f$ is differentiable at $x$ and $g$ is differentiable at $u = f(x)$, then the composition $g \circ f$ is differentiable at $x$:`,
          String.raw`For multi-layer compositions $y = u(v(w(x)))$, differentiate from the outside in and multiply every link: $\dfrac{dy}{dx} = \dfrac{dy}{du}\cdot\dfrac{du}{dv}\cdot\dfrac{dv}{dw}\cdot\dfrac{dw}{dx}$.`,
        ],
        latex: String.raw`(g \circ f)'(x) = \bigl[g(f(x))\bigr]' = g'(f(x))\cdot f'(x) \qquad \left(\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx}\right)`,
      },
      {
        type: 'paragraph',
        text: String.raw`There is a subtle gap in the naive proof: setting $k = f(x+h) - f(x)$ and multiplying/dividing by $k$ fails if $k = 0$ infinitely often as $h \to 0$ (for instance, when $f$ is constant). Defining an auxiliary function $\lambda(t)$ eliminates division by zero completely:`,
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
        caption: String.raw`Since $g$ is differentiable at $u$, $\lim_{t \to 0} \lambda(t) = 0 = \lambda(0)$, so $\lambda$ is continuous at $t = 0$.`,
      },
      {
        type: 'paragraph',
        text: String.raw`For every $t$ (including $t = 0$, where both sides vanish!), $g(u+t) - g(u) = t\bigl[\lambda(t) + g'(u)\bigr]$. Substitute $t = k(h)$ and divide by $h$. Continuity of $f$ at $x$ gives $k(h) \to 0$ as $h \to 0$, so $\lambda(k(h)) \to \lambda(0) = 0$:`,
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
        title: 'Generalized Power Rule and Quick Shortcuts',
        body: [
          String.raw`Combining the chain rule with the power rule gives $\bigl[u(x)^r\bigr]' = r\,[u(x)]^{r-1}\cdot u'(x)$ wherever both sides are defined. Memorizing the square-root and reciprocal shortcuts saves time on long calculations.`,
        ],
        latex: String.raw`\bigl(\sqrt{u}\bigr)' = \frac{u'}{2\sqrt{u}} \quad (u > 0), \qquad \left(\frac{1}{u}\right)' = -\frac{u'}{u^2} \quad (u \neq 0)`,
      },
      {
        type: 'table',
        headers: ['Rule', 'Formula', 'Condition'],
        rows: [
          ['Constant', String.raw`$(c)' = 0$`, String.raw`$c \in \mathbb{R}$`],
          ['Power', String.raw`$(x^n)' = nx^{n-1}$`, String.raw`$n \in \mathbb{Z}$ ($x \neq 0$ if $n \le 0$)`],
          ['Linearity', String.raw`$(af + bg)' = af' + bg'$`, String.raw`$f, g$ differentiable`],
          ['Product', String.raw`$(fg)' = f'g + fg'$`, String.raw`$f, g$ differentiable`],
          ['Quotient', String.raw`$(f/g)' = \frac{f'g - fg'}{g^2}$`, String.raw`$g(x) \neq 0$`],
          ['Chain', String.raw`$(g \circ f)'(x) = g'(f(x))\,f'(x)$`, String.raw`$f$ diff. at $x$; $g$ diff. at $f(x)$`],
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t2-we1',
        title: String.raw`Product and Quotient Rules in Action`,
        problem: String.raw`Find the derivative of $f(x) = (x^2 + 1)(x^5 + 4x^2 + 2x + 1)$ and compute $g'(0)$ for $g(x) = \dfrac{x^2 + 1}{x + 2}$.`,
        steps: [
          String.raw`Apply the product rule to $f$: $f'(x) = (x^2+1)'(x^5+4x^2+2x+1) + (x^2+1)(x^5+4x^2+2x+1)'$.`,
          String.raw`Differentiate each polynomial factor: $f'(x) = 2x(x^5+4x^2+2x+1) + (x^2+1)(5x^4+8x+2)$.`,
          String.raw`Expand and combine like terms: $(2x^6 + 8x^3 + 4x^2 + 2x) + (5x^6 + 5x^4 + 8x^3 + 2x^2 + 8x + 2) = 7x^6 + 5x^4 + 16x^3 + 6x^2 + 10x + 2$.`,
          String.raw`Apply the quotient rule to $g$ ($x \neq -2$): $g'(x) = \frac{2x(x+2) - (x^2+1)(1)}{(x+2)^2} = \frac{2x^2 + 4x - x^2 - 1}{(x+2)^2} = \frac{x^2 + 4x - 1}{(x+2)^2}$.`,
          String.raw`Evaluate at $x = 0$: $g'(0) = \frac{0 + 0 - 1}{(0 + 2)^2} = -\frac{1}{4}$.`,
        ],
        finalAnswer: String.raw`$f'(x) = 7x^6 + 5x^4 + 16x^3 + 6x^2 + 10x + 2$, $g'(0) = -\frac{1}{4}$`,
      },
      {
        id: 'ch3-t2-we2',
        title: String.raw`Nested Layers with the Chain Rule`,
        problem: String.raw`(a) Find $f'(0)$ for $f(x) = (2x + 3)^{100}$. (b) Find $\dfrac{dy}{dx}$ at $x = 1$ when $y = u^3 - 5u^2 + 4u + 8$ and $u = \sqrt{4x + 5}$.`,
        steps: [
          String.raw`(a) Outer layer $u^{100}$, inner layer $u = 2x + 3$. By the generalized power rule: $f'(x) = 100(2x+3)^{99}\cdot (2x+3)' = 200(2x+3)^{99}$.`,
          String.raw`At $x = 0$, $f'(0) = 200 \cdot 3^{99}$.`,
          String.raw`(b) At $x = 1$, the intermediate variable is $u = \sqrt{4(1)+5} = \sqrt{9} = 3$.`,
          String.raw`Compute each link separately: $\frac{dy}{du} = 3u^2 - 10u + 4$, equal to $27 - 30 + 4 = 1$ at $u = 3$; $\frac{du}{dx} = \frac{4}{2\sqrt{4x+5}} = \frac{2}{\sqrt{4x+5}}$, equal to $\frac{2}{3}$ at $x = 1$.`,
          String.raw`Multiply the links: $\left.\frac{dy}{dx}\right|_{x=1} = 1 \cdot \frac{2}{3} = \frac{2}{3}$.`,
        ],
        finalAnswer: String.raw`(a) $200 \cdot 3^{99}$  (b) $\frac{2}{3}$`,
      },
      {
        id: 'ch3-t2-we3',
        title: String.raw`Table-Based Chain Rule (Balcı, Problem 8)`,
        problem: String.raw`Using the table values
$x=-1$: $f=1,\ g=2,\ f'=0,\ g'=-1$;
$x=0$: $f=2,\ g=-1,\ f'=2,\ g'=0$;
$x=1$: $f=1,\ g=2,\ f'=-1,\ g'=-1$;
$x=2$: $f=0,\ g=1,\ f'=1,\ g'=2$,
compute $(f \circ g)'(-1)$, $(f \circ g)'(0)$, $(f \circ g)'(2)$, and $(g \circ f)'(1)$.`,
        steps: [
          String.raw`In $(f \circ g)'(x) = f'(g(x))\cdot g'(x)$, first evaluate the inner output $g(x)$, then read the $f'$ column at that new input.`,
          String.raw`$(f \circ g)'(-1) = f'(g(-1))\cdot g'(-1) = f'(2)\cdot (-1) = 1\cdot (-1) = -1$.`,
          String.raw`$(f \circ g)'(0) = f'(g(0))\cdot g'(0) = f'(-1)\cdot 0 = 0\cdot 0 = 0$.`,
          String.raw`$(f \circ g)'(2) = f'(g(2))\cdot g'(2) = f'(1)\cdot 2 = (-1)\cdot 2 = -2$.`,
          String.raw`$(g \circ f)'(1) = g'(f(1))\cdot f'(1) = g'(1)\cdot (-1) = (-1)\cdot (-1) = 1$.`,
        ],
        finalAnswer: String.raw`$-1,\ 0,\ -2,\ 1$`,
      },
      {
        id: 'ch3-t2-we4',
        title: String.raw`Related Rates: Inflating Spherical Balloon`,
        problem: String.raw`A spherical balloon is being inflated so that its radius increases at $0.3\text{ cm/s}$ when $r = 4$ cm. Find the rate of change of its volume at that instant.`,
        steps: [
          String.raw`Volume depends on radius via $V(r) = \frac{4}{3}\pi r^3$, while radius depends on time $r = r(t)$.`,
          String.raw`By the chain rule, $\frac{dV}{dt} = \frac{dV}{dr}\cdot\frac{dr}{dt} = 4\pi r^2 \cdot \frac{dr}{dt}$.`,
          String.raw`Substitute $r = 4$ and $\frac{dr}{dt} = 0.3 = \frac{3}{10}$: $\frac{dV}{dt} = 4\pi(16)\cdot \frac{3}{10} = 64\pi \cdot \frac{3}{10} = \frac{96\pi}{5} = 19.2\pi \approx 60.32\text{ cm}^3/\text{s}$.`,
        ],
        finalAnswer: String.raw`$19.2\pi \approx 60.32\text{ cm}^3/\text{s}$`,
      },
      {
        id: 'ch3-t2-we5',
        title: String.raw`Parity of Derivatives: Even and Odd Functions`,
        problem: String.raw`Prove that the derivative of a differentiable odd function is even, and the derivative of a differentiable even function is odd. Does the converse hold?`,
        steps: [
          String.raw`If $f$ is odd, then $f(-x) = -f(x)$ for all $x$. Differentiating both sides using the chain rule gives $f'(-x)\cdot (-1) = -f'(x) \implies f'(-x) = f'(x)$, so $f'$ is even.`,
          String.raw`If $g$ is even, then $g(-x) = g(x)$ for all $x$. Differentiating both sides gives $g'(-x)\cdot (-1) = g'(x) \implies g'(-x) = -g'(x)$, so $g'$ is odd.`,
          String.raw`Converse check: let $h(x) = x^3 + 1$. Its derivative $h'(x) = 3x^2$ is even, yet $h(-1) = 0$ and $h(1) = 2$, so $h$ is neither even nor odd. (By contrast, shifting an odd function vertically breaks oddness, whereas shifting an even function vertically preserves evenness, so a differentiable function on $\mathbb{R}$ with an odd derivative must be even.)`,
        ],
        finalAnswer: String.raw`Odd $\implies$ even derivative; even $\implies$ odd derivative. Even derivative does not force the function to be odd (e.g., $x^3 + 1$).`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t2-q1',
        difficulty: 'Temel',
        prompt: String.raw`Differentiate $g(x) = \dfrac{1}{x+1} - \dfrac{1}{x-1}$.`,
        hint: String.raw`Use the reciprocal rule $(1/u)' = -u'/u^2$ on each term.`,
        answer: String.raw`$g'(x) = \frac{1}{(x-1)^2} - \frac{1}{(x+1)^2} = \frac{4x}{(x^2-1)^2}$`,
        steps: [
          String.raw`$\left(\frac{1}{x+1}\right)' = -\frac{1}{(x+1)^2}$ and $\left(\frac{1}{x-1}\right)' = -\frac{1}{(x-1)^2}$.`,
          String.raw`Subtract: $g'(x) = -\frac{1}{(x+1)^2} + \frac{1}{(x-1)^2}$.`,
          String.raw`Common denominator: $\frac{(x+1)^2 - (x-1)^2}{(x^2-1)^2} = \frac{4x}{(x^2-1)^2}$ ($x \neq \pm 1$).`,
        ],
      },
      {
        id: 'ch3-t2-q2',
        difficulty: 'Temel',
        prompt: String.raw`For constants $a, b, c, d$, find the derivative of the Möbius function $s(x) = \dfrac{ax + b}{cx + d}$.`,
        hint: String.raw`Apply the quotient rule and cancel the $acx$ terms in the numerator.`,
        answer: String.raw`$s'(x) = \frac{ad - bc}{(cx+d)^2}$`,
        steps: [
          String.raw`Quotient rule ($cx + d \neq 0$): $s'(x) = \frac{a(cx+d) - c(ax+b)}{(cx+d)^2}$.`,
          String.raw`Expand the numerator: $acx + ad - acx - bc = ad - bc$.`,
          String.raw`Result: $s'(x) = \frac{ad - bc}{(cx+d)^2}$, whose numerator is a $2\times 2$ determinant.`,
        ],
      },
      {
        id: 'ch3-t2-q3',
        difficulty: 'Orta',
        prompt: String.raw`Compute $k'(0)$ for $k(x) = \dfrac{(1-x)^2}{(1+x)^3}$.`,
        hint: String.raw`Combine the quotient and chain rules, then plug in $x = 0$ directly without expanding.`,
        answer: String.raw`$k'(0) = -5$`,
        steps: [
          String.raw`Numerator derivative: $2(1-x)(-1) = -2(1-x)$; denominator derivative: $3(1+x)^2(1) = 3(1+x)^2$.`,
          String.raw`Quotient rule: $k'(x) = \frac{-2(1-x)(1+x)^3 - 3(1+x)^2(1-x)^2}{(1+x)^6}$.`,
          String.raw`Substitute $x = 0$: $k'(0) = \frac{-2(1)(1) - 3(1)(1)}{1^6} = -5$.`,
        ],
      },
      {
        id: 'ch3-t2-q4',
        difficulty: 'Orta',
        prompt: String.raw`Suppose at $x = 1$, $(f, g, f', g') = (1, 3, -1, 0)$ and at $x = 3$, $(f, g, f', g') = (4, 1, 3, 2)$. Find $(f/g)'(3)$ and $\bigl(\sqrt{f^2 + g^2}\bigr)'(3)$.`,
        hint: String.raw`For the second expression use $(\sqrt{u})' = \frac{u'}{2\sqrt{u}}$ with $u = f^2 + g^2$.`,
        answer: String.raw`$-5$ and $\frac{14}{\sqrt{17}}$`,
        steps: [
          String.raw`Quotient rule: $(f/g)'(3) = \frac{f'(3)g(3) - f(3)g'(3)}{[g(3)]^2} = \frac{3(1) - 4(2)}{1^2} = -5$.`,
          String.raw`Chain rule: $\bigl(\sqrt{f^2+g^2}\bigr)'(x) = \frac{2f(x)f'(x) + 2g(x)g'(x)}{2\sqrt{f^2(x)+g^2(x)}} = \frac{f(x)f'(x) + g(x)g'(x)}{\sqrt{f^2(x)+g^2(x)}}$.`,
          String.raw`Substitute $x = 3$: $\frac{4(3) + 1(2)}{\sqrt{4^2 + 1^2}} = \frac{12 + 2}{\sqrt{17}} = \frac{14}{\sqrt{17}}$.`,
        ],
      },
      {
        id: 'ch3-t2-q5',
        difficulty: 'İleri',
        prompt: String.raw`Given $f(0) = 1$, $\lim_{x \to 0} \dfrac{f(x) - 1}{x} = 2$, and $g(x) = (x^2 + 3)^4 f(x)$, find $g'(0)$.`,
        hint: String.raw`Recognize the given limit as the definition of $f'(0)$.`,
        answer: String.raw`$g'(0) = 162$`,
        steps: [
          String.raw`Because $f(0) = 1$, $\lim_{x \to 0} \frac{f(x)-1}{x} = \lim_{x \to 0} \frac{f(x)-f(0)}{x-0} = f'(0) = 2$.`,
          String.raw`Product and chain rules: $g'(x) = 4(x^2+3)^3(2x)f(x) + (x^2+3)^4 f'(x)$.`,
          String.raw`Evaluate at $x = 0$: $g'(0) = 0 + 3^4 \cdot 2 = 81 \cdot 2 = 162$.`,
        ],
      },
    ],
  },
  {
    id: 'ch3-t3',
    chapterId: 'ch3',
    number: '3.3',
    title: 'Derivative of an Inverse Function',
    shortSummary:
      'Derivation and application of (f^-1)’(y) = 1 / f’(x).',
    pdfPages: 'Book p. 123',
    blocks: [
      {
        type: 'heading',
        text: 'Geometric Intuition: Reciprocal Slopes',
      },
      {
        type: 'paragraph',
        text: String.raw`The graph of the inverse function $f^{-1}$ is the reflection of the graph of $f$ across the line $y = x$. Reflecting swaps every point $(x_0, y_0)$ with $(y_0, x_0)$ and therefore swaps horizontal run ($\Delta x$) with vertical rise ($\Delta y$). Consequently, if the tangent to $f$ at $(x_0, y_0)$ has slope $m = \Delta y / \Delta x$, the tangent to $f^{-1}$ at $(y_0, x_0)$ has the reciprocal slope $1/m = \Delta x / \Delta y$.`,
      },
      {
        type: 'heading',
        text: 'Derivation via the Chain Rule and Limit Definition',
      },
      {
        type: 'paragraph',
        text: String.raw`The defining identity of the inverse is $f(f^{-1}(y)) = y$. Assuming $f^{-1}$ is differentiable, applying the chain rule with respect to $y$ yields the formula in two lines:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\frac{d}{dy}\bigl[f(f^{-1}(y))\bigr] &= \frac{d}{dy}(y) \\
f'(f^{-1}(y)) \cdot (f^{-1})'(y) &= 1 \\
(f^{-1})'(y_0) &= \frac{1}{f'(f^{-1}(y_0))} = \frac{1}{f'(x_0)} \qquad \bigl(y_0 = f(x_0),\ f'(x_0) \neq 0\bigr)
\end{aligned}`,
        caption: String.raw`In Leibniz notation this reads memorably as $\dfrac{dx}{dy} = \dfrac{1}{dy/dx}$.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: String.raw`Theorem 3.10 — Derivative of an Inverse Function`,
        body: [
          String.raw`Let $f : [a, b] \to [c, d]$ be bijective. If $f$ is differentiable at $x_0 \in (a, b)$ and $f'(x_0) \neq 0$, then $f^{-1} : [c, d] \to [a, b]$ is differentiable at $y_0 = f(x_0)$ and:`,
        ],
        latex: String.raw`(f^{-1})'(y_0) = \frac{1}{f'(x_0)}`,
      },
      {
        type: 'paragraph',
        text: String.raw`The limit-definition proof avoids assuming in advance that $f^{-1}$ is differentiable. Put $y = f(x)$ and $y_0 = f(x_0)$. Since $f$ is differentiable at $x_0$, it is continuous there; the inverse of a continuous bijection is also continuous, so $y \to y_0$ implies $x \to x_0$:`,
      },
      {
        type: 'formula',
        latex: String.raw`(f^{-1})'(y_0) = \lim_{y \to y_0} \frac{f^{-1}(y) - f^{-1}(y_0)}{y - y_0} = \lim_{x \to x_0} \frac{x - x_0}{f(x) - f(x_0)} = \lim_{x \to x_0} \frac{1}{\dfrac{f(x) - f(x_0)}{x - x_0}} = \frac{1}{f'(x_0)}`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Two Essential Precautions',
        body: [
          String.raw`1) Match the right input: to compute $(f^{-1})'(y_0)$, do NOT plug $y_0$ into $f'$. First solve $f(x_0) = y_0$ for $x_0$, then evaluate $f'(x_0)$.`,
          String.raw`2) Zero-slope barrier: if $f'(x_0) = 0$, reflection across $y = x$ turns that horizontal tangent into a vertical tangent, so $f^{-1}$ fails to be differentiable at $y_0 = f(x_0)$ (for example, $f(x) = x^3$ has $f'(0) = 0$, and $f^{-1}(y) = \sqrt[3]{y}$ has a vertical tangent at $y = 0$).`,
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`The real power of this theorem appears when solving for $f^{-1}(y)$ explicitly is hard or impossible. Functions such as $f(x) = x^5 + x$ and $f(x) = x^3 + 4x$ resist simple closed-form inversion, yet we can find the derivative of their inverses at nice outputs in seconds.`,
      },
      {
        type: 'heading',
        text: 'Three-Step Workflow',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`Verify $f$ is one-to-one (typically by checking $f'(x) > 0$ or $f'(x) < 0$).`,
          String.raw`Find the unique $x_0$ satisfying $f(x_0) = y_0$.`,
          String.raw`Confirm $f'(x_0) \neq 0$ and compute $(f^{-1})'(y_0) = \dfrac{1}{f'(x_0)}$.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t3-we1',
        title: String.raw`No Explicit Inverse Needed: $f(x) = x^5 + x$`,
        problem: String.raw`Given $f(x) = x^5 + x$, compute $(f^{-1})'(2)$.`,
        steps: [
          String.raw`Check invertibility: $f'(x) = 5x^4 + 1$. Since $5x^4 \ge 0$, we have $f'(x) \ge 1 > 0$ everywhere, so $f$ is strictly increasing and bijective on $\mathbb{R}$.`,
          String.raw`Solve $f(x_0) = 2 \implies x_0^5 + x_0 = 2$. By inspection $x_0 = 1$ works ($1^5 + 1 = 2$), and monotonicity guarantees uniqueness.`,
          String.raw`Compute $f'(1) = 5(1)^4 + 1 = 6 \neq 0$.`,
          String.raw`By Theorem 3.10, $(f^{-1})'(2) = \frac{1}{f'(1)} = \frac{1}{6}$.`,
        ],
        finalAnswer: String.raw`$(f^{-1})'(2) = \frac{1}{6}$`,
      },
      {
        id: 'ch3-t3-we2',
        title: String.raw`Cubic Example: $f(x) = x^3 + 4x$ (Balcı, Problem 7)`,
        problem: String.raw`Find $(f^{-1})'(5)$ for $f(x) = x^3 + 4x$.`,
        steps: [
          String.raw`Since $f'(x) = 3x^2 + 4 \ge 4 > 0$, $f$ is strictly increasing and has a global inverse.`,
          String.raw`Solve $f(x_0) = 5 \implies x_0^3 + 4x_0 = 5$. Trying $x_0 = 1$ gives $1 + 4 = 5$, the unique root.`,
          String.raw`Evaluate $f'(1) = 3(1)^2 + 4 = 7$.`,
          String.raw`Therefore $(f^{-1})'(5) = \frac{1}{f'(1)} = \frac{1}{7}$.`,
        ],
        finalAnswer: String.raw`$(f^{-1})'(5) = \frac{1}{7}$`,
      },
      {
        id: 'ch3-t3-we3',
        title: String.raw`Cross-Check with an Explicit Inverse`,
        problem: String.raw`For $f : [0, \infty) \to [-1, \infty)$, $f(x) = x^2 - 1$, compute $(f^{-1})'(3)$ both by Theorem 3.10 and by differentiating $f^{-1}(y)$ explicitly.`,
        steps: [
          String.raw`Via the theorem: solve $x^2 - 1 = 3 \implies x^2 = 4$. The domain $[0, \infty)$ picks $x_0 = 2$.`,
          String.raw`$f'(x) = 2x \implies f'(2) = 4$, giving $(f^{-1})'(3) = \frac{1}{4}$.`,
          String.raw`Via the explicit inverse: $y = x^2 - 1$ with $x \ge 0$ gives $f^{-1}(y) = \sqrt{y + 1}$. Differentiating yields $(f^{-1})'(y) = \frac{1}{2\sqrt{y+1}}$, which equals $\frac{1}{2\sqrt{4}} = \frac{1}{4}$ at $y = 3$.`,
          String.raw`Notice that at $y_0 = -1$ ($x_0 = 0$), $f'(0) = 0$ and the explicit formula blows up — $f^{-1}$ is not differentiable there.`,
        ],
        finalAnswer: String.raw`$(f^{-1})'(3) = \frac{1}{4}$`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t3-q1',
        difficulty: 'Temel',
        prompt: String.raw`Use Theorem 3.10 to compute $(f^{-1})'(7)$ for $f(x) = 2x + 3$.`,
        hint: String.raw`Solve $2x_0 + 3 = 7$ first to find $x_0$.`,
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
        prompt: String.raw`Calculate $(f^{-1})'(11)$ for $f(x) = x^3 + 2x - 1$.`,
        hint: String.raw`Look for a small integer root of $x_0^3 + 2x_0 = 12$.`,
        answer: String.raw`$(f^{-1})'(11) = \frac{1}{14}$`,
        steps: [
          String.raw`$f'(x) = 3x^2 + 2 > 0$, so $f$ is bijective on $\mathbb{R}$.`,
          String.raw`$x_0^3 + 2x_0 - 1 = 11 \implies x_0^3 + 2x_0 = 12$. Testing $x_0 = 2$ gives $8 + 4 = 12$.`,
          String.raw`$f'(2) = 3(4) + 2 = 14 \implies (f^{-1})'(11) = \frac{1}{14}$.`,
        ],
      },
      {
        id: 'ch3-t3-q3',
        difficulty: 'Orta',
        prompt: String.raw`Find $(f^{-1})'\!\left(\frac{\pi}{2} + 1\right)$ for $f(x) = x + \sin x$.`,
        hint: String.raw`Check that $x_0 = \frac{\pi}{2}$ satisfies $f(x_0) = \frac{\pi}{2} + 1$.`,
        answer: String.raw`$(f^{-1})'\!\left(\frac{\pi}{2} + 1\right) = 1$`,
        steps: [
          String.raw`$f'(x) = 1 + \cos x \ge 0$, vanishing only at isolated points $(2k+1)\pi$, so $f$ is strictly increasing and one-to-one.`,
          String.raw`$f(\pi/2) = \frac{\pi}{2} + \sin(\pi/2) = \frac{\pi}{2} + 1$, giving $x_0 = \frac{\pi}{2}$.`,
          String.raw`$f'(\pi/2) = 1 + \cos(\pi/2) = 1 \neq 0$, so $(f^{-1})'(\pi/2 + 1) = \frac{1}{1} = 1$.`,
        ],
      },
      {
        id: 'ch3-t3-q4',
        difficulty: 'İleri',
        prompt: String.raw`Let $f(x) = x^5 + 2x^3 + x$ and $g(x) = f^{-1}(x^2 + 3)$. Compute $g'(1)$.`,
        hint: String.raw`Apply the chain rule first: $g'(x) = (f^{-1})'(x^2+3)\cdot 2x$.`,
        answer: String.raw`$g'(1) = \frac{1}{6}$`,
        steps: [
          String.raw`By the chain rule, $g'(1) = (f^{-1})'(1^2 + 3)\cdot 2(1) = 2\,(f^{-1})'(4)$.`,
          String.raw`Since $f'(x) = 5x^4 + 6x^2 + 1 \ge 1 > 0$, $f$ is invertible. Solve $x_0^5 + 2x_0^3 + x_0 = 4 \implies x_0 = 1$ ($1 + 2 + 1 = 4$).`,
          String.raw`$f'(1) = 5 + 6 + 1 = 12 \implies (f^{-1})'(4) = \frac{1}{12}$.`,
          String.raw`Multiply: $g'(1) = 2 \cdot \frac{1}{12} = \frac{1}{6}$.`,
        ],
      },
    ],
  },
  {
    id: 'ch3-t4',
    chapterId: 'ch3',
    number: '3.4',
    title: 'Derivatives of Trigonometric Functions',
    shortSummary:
      'Deriving derivatives of sin, cos, tan, cot, sec, and csc from first principles and rules.',
    pdfPages: 'Book pp. 126–128',
    blocks: [
      {
        type: 'heading',
        text: String.raw`First-Principles Proofs for $(\sin x)'$ and $(\cos x)'$`,
      },
      {
        type: 'paragraph',
        text: String.raw`Every trigonometric derivative rests on $\sin x$ and $\cos x$. Deriving them from the limit definition relies on two limits proven in Section 2.3: $\lim_{h \to 0} \dfrac{\sin h}{h} = 1$ and $\lim_{h \to 0} \dfrac{\cos h - 1}{h} = 0$. Let us quickly recap why the second limit vanishes:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\lim_{h \to 0} \frac{\cos h - 1}{h} &= \lim_{h \to 0} \frac{(1 - 2\sin^2(h/2)) - 1}{h} \\
&= \lim_{h \to 0} \left[-\frac{\sin(h/2)}{h/2} \cdot \sin\frac{h}{2}\right] = (-1) \cdot 0 = 0
\end{aligned}`,
        caption: String.raw`Both fundamental limits require angles measured in radians.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Now expand $\sin(x+h) = \sin x \cos h + \cos x \sin h$ inside the difference quotient:`,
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
        text: String.raw`Using $\cos(x+h) = \cos x \cos h - \sin x \sin h$, the exact same argument yields $(\cos x)'$:`,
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
        title: 'Why Radians Are Mandatory',
        body: [
          String.raw`If $x$ is measured in degrees, then $\sin x^\circ = \sin\!\left(\frac{\pi}{180}x\right)$, whose derivative introduces an extra factor $\frac{\pi}{180}\cos x^\circ$. Throughout calculus, angles are always in radians so that $(\sin x)' = \cos x$ stays clean.`,
        ],
      },
      {
        type: 'heading',
        text: 'Deriving the Remaining Four via the Quotient Rule',
      },
      {
        type: 'paragraph',
        text: String.raw`Writing $\tan x$, $\cot x$, $\sec x$, and $\csc x$ in terms of $\sin x$ and $\cos x$ lets the quotient rule produce all four derivatives in one sweep:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(\tan x)' &= \left(\frac{\sin x}{\cos x}\right)' = \frac{\cos x \cdot \cos x - \sin x \cdot (-\sin x)}{\cos^2 x} = \frac{\cos^2 x + \sin^2 x}{\cos^2 x} = \sec^2 x = 1 + \tan^2 x \\[8pt]
(\cot x)' &= \left(\frac{\cos x}{\sin x}\right)' = \frac{(-\sin x)\sin x - \cos x \cdot \cos x}{\sin^2 x} = \frac{-(\sin^2 x + \cos^2 x)}{\sin^2 x} = -\csc^2 x = -(1 + \cot^2 x) \\[8pt]
(\sec x)' &= \left(\frac{1}{\cos x}\right)' = \frac{0 - (-\sin x)}{\cos^2 x} = \frac{1}{\cos x}\cdot\frac{\sin x}{\cos x} = \sec x \tan x \\[8pt]
(\csc x)' &= \left(\frac{1}{\sin x}\right)' = \frac{0 - \cos x}{\sin^2 x} = -\frac{1}{\sin x}\cdot\frac{\cos x}{\sin x} = -\csc x \cot x
\end{aligned}`,
        caption: String.raw`Domain restrictions: $x \neq (2k+1)\frac{\pi}{2}$ for $\tan, \sec$; $x \neq k\pi$ for $\cot, \csc$ ($k \in \mathbb{Z}$).`,
      },
      {
        type: 'heading',
        text: 'Chain-Rule Summary Table',
      },
      {
        type: 'paragraph',
        text: String.raw`In practice most expressions are compositions like $\sin(3x)$ or $\tan^3(x^2)$. For any differentiable $u = u(x)$, notice the reliable sign pattern: every co-function ($\cos, \cot, \csc$) carries a minus sign.`,
      },
      {
        type: 'table',
        headers: ['Function', 'Derivative ($u = u(x)$)', 'Domain condition'],
        rows: [
          [String.raw`$\sin u$`, String.raw`$(\cos u)\,u'$`, String.raw`$u$ differentiable`],
          [String.raw`$\cos u$`, String.raw`$-(\sin u)\,u'$`, String.raw`$u$ differentiable`],
          [String.raw`$\tan u$`, String.raw`$\sec^2 u \cdot u' = (1 + \tan^2 u)\,u'$`, String.raw`$u \neq (2k+1)\frac{\pi}{2}$`],
          [String.raw`$\cot u$`, String.raw`$-\csc^2 u \cdot u' = -(1 + \cot^2 u)\,u'$`, String.raw`$u \neq k\pi$`],
          [String.raw`$\sec u$`, String.raw`$\sec u \tan u \cdot u'$`, String.raw`$u \neq (2k+1)\frac{\pi}{2}$`],
          [String.raw`$\csc u$`, String.raw`$-\csc u \cot u \cdot u'$`, String.raw`$u \neq k\pi$`],
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: String.raw`Notation Check: $\sin^n(x)$ vs $\sin(x^n)$`,
        body: [
          String.raw`$\sin^3 x$ means $(\sin x)^3$, so its outer layer is cubing: $3\sin^2 x\cos x$. By contrast, $\sin(x^3)$ has sine as its outer layer: $3x^2\cos(x^3)$. Also note a misprint in Balcı p. 126 where $-\frac{1}{\sin^2 x}$ appears at the end of the $(\tan x)'$ line; the correct identity is $(\tan x)' = \frac{1}{\cos^2 x} = \sec^2 x = 1 + \tan^2 x$.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t4-we1',
        title: String.raw`Nested Trigonometric Chain Rules`,
        problem: String.raw`Differentiate (a) $y = \sin 3x + \cos(x^2 + 1)$ and (b) $y = (\tan\sqrt{x})^5$.`,
        steps: [
          String.raw`(a) Apply the chain rule term by term: $y' = \cos(3x)\cdot (3x)' - \sin(x^2+1)\cdot (x^2+1)' = 3\cos 3x - 2x\sin(x^2+1)$.`,
          String.raw`(b) Three layers: $(\cdot)^5$, then $\tan(\cdot)$, then $\sqrt{x}$. Differentiate outside-in ($x > 0$, $\sqrt{x} \neq (2k+1)\frac{\pi}{2}$):`,
          String.raw`$y' = 5(\tan\sqrt{x})^4 \cdot \sec^2(\sqrt{x}) \cdot \frac{1}{2\sqrt{x}} = \frac{5\tan^4(\sqrt{x})\sec^2(\sqrt{x})}{2\sqrt{x}}$.`,
        ],
        finalAnswer: String.raw`(a) $3\cos 3x - 2x\sin(x^2+1)$  (b) $\frac{5\tan^4\sqrt{x}\,\sec^2\sqrt{x}}{2\sqrt{x}}$`,
      },
      {
        id: 'ch3-t4-we2',
        title: String.raw`Simplifying with Double-Angle Identities: $\sin^4 x + \cos^4 x$`,
        problem: String.raw`Find and simplify the derivative of $y = \sin^4 x + \cos^4 x$.`,
        steps: [
          String.raw`Apply the generalized power and chain rules: $y' = 4\sin^3 x \cos x + 4\cos^3 x (-\sin x) = 4\sin x \cos x (\sin^2 x - \cos^2 x)$.`,
          String.raw`Use double-angle identities: $2\sin x \cos x = \sin 2x$ and $\sin^2 x - \cos^2 x = -\cos 2x$.`,
          String.raw`Substitute: $y' = 2\sin 2x (-\cos 2x) = -\sin 4x$.`,
          String.raw`Check: $\sin^4 x + \cos^4 x = 1 - \frac{1}{2}\sin^2 2x = \frac{3}{4} + \frac{1}{4}\cos 4x$, whose derivative is indeed $-\sin 4x$.`,
        ],
        finalAnswer: String.raw`$y' = -\sin 4x$`,
      },
      {
        id: 'ch3-t4-we3',
        title: String.raw`Evaluating at a Point: $(\sec 6x)^{3/2}$`,
        problem: String.raw`Compute $f'(\pi)$ for $f(x) = (\sec 6x)^{3/2}$.`,
        steps: [
          String.raw`Near $x = \pi$, $\sec(6\pi) = \frac{1}{\cos 6\pi} = 1 > 0$, so $f$ is well-defined and differentiable.`,
          String.raw`Differentiate with the generalized power and chain rules: $f'(x) = \frac{3}{2}(\sec 6x)^{1/2} \cdot (\sec 6x \tan 6x) \cdot 6 = 9(\sec 6x)^{3/2}\tan 6x$.`,
          String.raw`Evaluate at $x = \pi$: $f'(\pi) = 9(\sec 6\pi)^{3/2}\tan 6\pi = 9(1)^{3/2}\cdot 0 = 0$.`,
        ],
        finalAnswer: String.raw`$f'(\pi) = 0$`,
      },
      {
        id: 'ch3-t4-we4',
        title: String.raw`Clean Cancellation in a Quotient`,
        problem: String.raw`Differentiate $y = \dfrac{x\cos x - \sin x}{x\sin x + \cos x}$.`,
        steps: [
          String.raw`Numerator $u = x\cos x - \sin x$: $u' = (1\cdot\cos x - x\sin x) - \cos x = -x\sin x$.`,
          String.raw`Denominator $v = x\sin x + \cos x$: $v' = (1\cdot\sin x + x\cos x) - \sin x = x\cos x$.`,
          String.raw`Apply the quotient rule: $y' = \frac{(-x\sin x)(x\sin x + \cos x) - (x\cos x - \sin x)(x\cos x)}{(x\sin x + \cos x)^2}$.`,
          String.raw`Expand the numerator: $-x^2\sin^2 x - x\sin x\cos x - x^2\cos^2 x + x\sin x\cos x = -x^2(\sin^2 x + \cos^2 x) = -x^2$.`,
        ],
        finalAnswer: String.raw`$y' = \frac{-x^2}{(x\sin x + \cos x)^2}$`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t4-q1',
        difficulty: 'Temel',
        prompt: String.raw`Differentiate $y = \tan x \sec x$ and express the answer in terms of $\sin x$ and $\cos x$.`,
        hint: String.raw`Apply the product rule, then rewrite every term with $\sin x$ and $\cos x$.`,
        answer: String.raw`$y' = \sec^3 x + \sec x\tan^2 x = \frac{1 + \sin^2 x}{\cos^3 x}$`,
        steps: [
          String.raw`Product rule: $y' = \sec^2 x \cdot \sec x + \tan x \cdot (\sec x \tan x) = \sec x(\sec^2 x + \tan^2 x)$.`,
          String.raw`Convert to sine and cosine: $\frac{1}{\cos x}\left(\frac{1}{\cos^2 x} + \frac{\sin^2 x}{\cos^2 x}\right) = \frac{1 + \sin^2 x}{\cos^3 x}$.`,
        ],
      },
      {
        id: 'ch3-t4-q2',
        difficulty: 'Orta',
        prompt: String.raw`Find and simplify the derivative of $y = \dfrac{1}{3}\tan^3 x - \tan x + x$.`,
        hint: String.raw`Factor out $\sec^2 x$ and replace it with $1 + \tan^2 x$.`,
        answer: String.raw`$y' = \tan^4 x$`,
        steps: [
          String.raw`Differentiate: $y' = \frac{1}{3}\cdot 3\tan^2 x\sec^2 x - \sec^2 x + 1 = \sec^2 x(\tan^2 x - 1) + 1$.`,
          String.raw`Substitute $\sec^2 x = \tan^2 x + 1$: $(\tan^2 x + 1)(\tan^2 x - 1) + 1$.`,
          String.raw`Simplify via difference of squares: $(\tan^4 x - 1) + 1 = \tan^4 x$.`,
        ],
      },
      {
        id: 'ch3-t4-q3',
        difficulty: 'Orta',
        prompt: String.raw`Compute $g'\!\left(\frac{\pi}{4}\right)$ for $g(x) = \dfrac{1}{\sin x + \cos x}$.`,
        hint: String.raw`Use $(1/u)' = -u'/u^2$ and substitute $x = \pi/4$.`,
        answer: String.raw`$g'\!\left(\frac{\pi}{4}\right) = 0$`,
        steps: [
          String.raw`$g'(x) = \frac{-(\cos x - \sin x)}{(\sin x + \cos x)^2} = \frac{\sin x - \cos x}{(\sin x + \cos x)^2}$.`,
          String.raw`At $x = \frac{\pi}{4}$, $\sin\frac{\pi}{4} = \cos\frac{\pi}{4} = \frac{\sqrt{2}}{2}$, so the numerator is $0$ while the denominator is $(\sqrt{2})^2 = 2$. Result: $0$.`,
        ],
      },
      {
        id: 'ch3-t4-q4',
        difficulty: 'İleri',
        prompt: String.raw`Compute $k'\!\left(\frac{\pi}{4}\right)$ for $k(x) = (\tan x)^7 + \tan 7x$.`,
        hint: String.raw`The outer layer of the first term is $u^7$; for the second term it is $\tan v$. Evaluate $\sec^2(7\pi/4) = 1 + \tan^2(7\pi/4)$ carefully.`,
        answer: String.raw`$k'\!\left(\frac{\pi}{4}\right) = 28$`,
        steps: [
          String.raw`Chain rule: $k'(x) = 7\tan^6 x \cdot \sec^2 x + 7\sec^2(7x)$.`,
          String.raw`At $x = \frac{\pi}{4}$, $\tan\frac{\pi}{4} = 1$ and $\sec^2\frac{\pi}{4} = 1 + 1^2 = 2$.`,
          String.raw`Since $\frac{7\pi}{4}$ is in Quadrant IV, $\tan\frac{7\pi}{4} = -1$, so $\sec^2\frac{7\pi}{4} = 1 + (-1)^2 = 2$.`,
          String.raw`Sum: $k'\!\left(\frac{\pi}{4}\right) = 7(1)^6(2) + 7(2) = 14 + 14 = 28$.`,
        ],
      },
    ],
  },
  {
    id: 'ch3-t5',
    chapterId: 'ch3',
    number: '3.5',
    title: 'Derivatives of Inverse Trigonometric Functions',
    shortSummary:
      'Step-by-step derivations of arcsin, arccos, arctan, arccot derivatives and domain caveats.',
    pdfPages: 'Book pp. 128–132',
    blocks: [
      {
        type: 'heading',
        text: 'One Recipe: Inverse Function Rule + Pythagorean Identity',
      },
      {
        type: 'paragraph',
        text: String.raw`Rather than memorizing six algebraic fractions cold, we can derive every inverse trigonometric derivative with the inverse function rule $(f^{-1})'(x) = \dfrac{1}{f'(y)}$ (where $y = f^{-1}(x) \iff f(y) = x$). The recipe is always identical: check the principal range to fix the sign of the trig term, then convert from $y$ back to $x$ using a Pythagorean identity or a right triangle.`,
      },
      {
        type: 'heading',
        text: String.raw`1) Deriving $(\arcsin x)'$ and $(\arccos x)'$`,
      },
      {
        type: 'paragraph',
        text: String.raw`For $y = \arcsin x$, we have $x \in [-1, 1]$, $y \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, and $\sin y = x$. On that interval $\cos y \ge 0$, so taking the square root chooses the positive sign: $\cos y = +\sqrt{1 - \sin^2 y}$.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(\arcsin x)' &= \frac{1}{(\sin y)'} = \frac{1}{\cos y} = \frac{1}{+\sqrt{1 - \sin^2 y}} = \frac{1}{\sqrt{1 - x^2}} \qquad (|x| < 1)
\end{aligned}`,
        caption: String.raw`At the endpoints $x = \pm 1$, $\cos y = 0$ (vertical tangents), so the derivative does not exist.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Similarly, for $y = \arccos x$, $y \in [0, \pi]$ and $\cos y = x$, where $\sin y \ge 0$:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(\arccos x)' &= \frac{1}{(\cos y)'} = \frac{1}{-\sin y} = \frac{-1}{+\sqrt{1 - \cos^2 y}} = \frac{-1}{\sqrt{1 - x^2}} \qquad (|x| < 1)
\end{aligned}`,
        caption: String.raw`This agrees immediately with differentiating the cofunction identity $\arcsin x + \arccos x = \frac{\pi}{2}$.`,
      },
      {
        type: 'heading',
        text: String.raw`2) Deriving $(\arctan x)'$ and $(\operatorname{arccot} x)'$`,
      },
      {
        type: 'paragraph',
        text: String.raw`For $y = \arctan x$, $y \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ and $\tan y = x$ for every real $x$. Because $(\tan y)' = 1 + \tan^2 y$ already expresses the derivative in terms of $\tan y$, no square root appears:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(\arctan x)' &= \frac{1}{(\tan y)'} = \frac{1}{1 + \tan^2 y} = \frac{1}{1 + x^2} && (x \in \mathbb{R}) \\[8pt]
(\operatorname{arccot} x)' &= \frac{1}{(\cot y)'} = \frac{1}{-(1 + \cot^2 y)} = \frac{-1}{1 + x^2} && (x \in \mathbb{R})
\end{aligned}`,
        caption: String.raw`Again, $\arctan x + \operatorname{arccot} x = \frac{\pi}{2}$ explains why their derivatives are exact negatives.`,
      },
      {
        type: 'heading',
        text: String.raw`3) Deriving $(\operatorname{arcsec} x)'$ and $(\operatorname{arccsc} x)'$: Why $|x|$ Appears`,
      },
      {
        type: 'paragraph',
        text: String.raw`Following the standard convention in Mustafa Balcı, $y = \operatorname{arcsec} x$ is the inverse of $\sec : [0, \pi]\setminus\{\pi/2\} \to (-\infty, -1] \cup [1, \infty)$ (so $\sec y = x$ and $y \in [0, \pi]$, $y \neq \pi/2$). Applying the inverse rule produces an ambiguous sign from $\tan y = \pm\sqrt{\sec^2 y - 1} = \pm\sqrt{x^2 - 1}$:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(\operatorname{arcsec} x)' &= \frac{1}{(\sec y)'} = \frac{1}{\sec y \tan y} = \frac{1}{x \cdot \bigl(\pm\sqrt{x^2 - 1}\bigr)}
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`The quadrant of $y$ settles the sign unambiguously. When $x > 1$, $0 < y < \frac{\pi}{2}$ (Quadrant I), so $\tan y > 0$ and $x\tan y = x\sqrt{x^2 - 1} = |x|\sqrt{x^2 - 1}$. When $x < -1$, $\frac{\pi}{2} < y < \pi$ (Quadrant II), so $\tan y < 0$; the product of two negatives is positive, giving $x\tan y = x(-\sqrt{x^2 - 1}) = (-x)\sqrt{x^2 - 1} = |x|\sqrt{x^2 - 1}$! Geometrically, both branches of $y = \operatorname{arcsec} x$ are strictly increasing, so the derivative must be positive on both branches.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(\operatorname{arcsec} x)' &= \frac{1}{|x|\sqrt{x^2 - 1}} && (|x| > 1) \\[8pt]
(\operatorname{arccsc} x)' &= \frac{-1}{|x|\sqrt{x^2 - 1}} && (|x| > 1)
\end{aligned}`,
        caption: String.raw`Never drop the absolute value unless the sign of $x$ is known. The identity $\operatorname{arcsec} x + \operatorname{arccsc} x = \frac{\pi}{2}$ yields the minus sign for $\operatorname{arccsc} x$.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Right-Triangle Sanity Check',
        body: [
          String.raw`Drawing a right triangle makes recovery instant: if $y = \arcsin x$ ($\sin y = x/1$), the opposite leg is $x$, hypotenuse is $1$, so the adjacent leg is $\sqrt{1 - x^2}$ and $\cos y = \sqrt{1 - x^2}$. If $y = \arctan x$ ($\tan y = x/1$), the legs are $x$ and $1$, hypotenuse is $\sqrt{1 + x^2}$, so $\sec^2 y = 1 + x^2$.`,
        ],
      },
      {
        type: 'heading',
        text: 'Complete Chain-Rule Summary Table',
      },
      {
        type: 'table',
        headers: ['Function', 'Derivative ($u = u(x)$)', 'Open differentiability domain'],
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
        title: 'Non-Differentiability at Domain Endpoints',
        body: [
          String.raw`Differentiating $\arcsin(u(x))$ or $\arccos(u(x))$ requires the strict inequality $|u(x)| < 1$, not $|u(x)| \le 1$. For instance, $f(x) = \arcsin(2x^2)$ is defined at $x = 1/\sqrt{2}$ (where $f = \pi/2$), yet $2x^2 = 1$ forces the denominator $\sqrt{1 - 4x^4}$ to vanish and leaves the function undefined for $x > 1/\sqrt{2}$. Hence $f'(1/\sqrt{2})$ does not exist.`,
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: String.raw`Convention Note for $\operatorname{arcsec}$`,
        body: [
          String.raw`This course and Mustafa Balcı define the range of $\operatorname{arcsec} x$ as $[0, \pi]\setminus\{\pi/2\}$, producing $|x|$ in the denominator. Some international textbooks instead choose $[0, \pi/2) \cup [\pi, 3\pi/2)$ so that the derivative writes $x$ without absolute value bars. Follow the textbook convention $\frac{1}{|x|\sqrt{x^2-1}}$ in this course.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t5-we1',
        title: String.raw`The Role of $|x|$: $\operatorname{arcsec}(e^x)$ and $\sqrt{x^2 - 1} - \operatorname{arcsec} x$`,
        problem: String.raw`(a) Differentiate $y = \operatorname{arcsec}(e^x)$ for $x > 0$. (b) For $f(x) = \sqrt{x^2 - 1} - \operatorname{arcsec} x$, compute $f'(\sqrt{2})$ and $f'(-\sqrt{2})$.`,
        steps: [
          String.raw`(a) Apply the chain rule: $y' = \frac{1}{|e^x|\sqrt{(e^x)^2 - 1}}\cdot (e^x)' = \frac{e^x}{|e^x|\sqrt{e^{2x} - 1}}$.`,
          String.raw`Since $e^x > 0$ for all real $x$, $|e^x| = e^x$ cancels; the condition $e^x > 1$ corresponds to $x > 0$, giving $y' = \frac{1}{\sqrt{e^{2x} - 1}}$.`,
          String.raw`(b) For $|x| > 1$, $f'(x) = \frac{2x}{2\sqrt{x^2 - 1}} - \frac{1}{|x|\sqrt{x^2 - 1}} = \frac{x}{\sqrt{x^2 - 1}} - \frac{1}{|x|\sqrt{x^2 - 1}}$.`,
          String.raw`At $x = \sqrt{2} > 0$, $|\sqrt{2}| = \sqrt{2}$: $f'(\sqrt{2}) = \frac{\sqrt{2}}{\sqrt{2-1}} - \frac{1}{\sqrt{2}\cdot 1} = \sqrt{2} - \frac{1}{\sqrt{2}} = \frac{1}{\sqrt{2}}$.`,
          String.raw`At $x = -\sqrt{2} < 0$, $|-\sqrt{2}| = +\sqrt{2}$: $f'(-\sqrt{2}) = \frac{-\sqrt{2}}{1} - \frac{1}{\sqrt{2}\cdot 1} = -\frac{3}{\sqrt{2}}$.`,
        ],
        finalAnswer: String.raw`(a) $\frac{1}{\sqrt{e^{2x}-1}}$ ($x > 0$)  (b) $f'(\sqrt{2}) = \frac{1}{\sqrt{2}}$, $f'(-\sqrt{2}) = -\frac{3}{\sqrt{2}}$`,
      },
      {
        id: 'ch3-t5-we2',
        title: String.raw`Parametric Simplification: $x\sqrt{a^2 - x^2} + a^2\arcsin(x/a)$`,
        problem: String.raw`For a constant $a > 0$ and $|x| < a$, differentiate $y = x\sqrt{a^2 - x^2} + a^2\arcsin\!\left(\frac{x}{a}\right)$.`,
        steps: [
          String.raw`Apply product and chain rules to the first term, and inverse-sine chain rule to the second:`,
          String.raw`$y' = \sqrt{a^2 - x^2} + x \cdot \frac{-2x}{2\sqrt{a^2 - x^2}} + a^2 \cdot \frac{1/a}{\sqrt{1 - (x/a)^2}}$.`,
          String.raw`Since $a > 0$, $\sqrt{1 - x^2/a^2} = \frac{\sqrt{a^2 - x^2}}{a}$, so the third term simplifies to $\frac{a}{\sqrt{a^2 - x^2}/a} = \frac{a^2}{\sqrt{a^2 - x^2}}$.`,
          String.raw`Combine over the common denominator $\sqrt{a^2 - x^2}$: $y' = \frac{(a^2 - x^2) - x^2 + a^2}{\sqrt{a^2 - x^2}} = \frac{2(a^2 - x^2)}{\sqrt{a^2 - x^2}} = 2\sqrt{a^2 - x^2}$.`,
        ],
        finalAnswer: String.raw`$y' = 2\sqrt{a^2 - x^2}$`,
      },
      {
        id: 'ch3-t5-we3',
        title: String.raw`A Subtle Constant Identity: $\arctan x - \operatorname{arccot}(1/x)$`,
        problem: String.raw`Find the derivative of $f(x) = \arctan(1/x)$ ($x \neq 0$) and $f'(1)$, then differentiate and interpret $g(x) = \arctan x - \operatorname{arccot}(1/x)$.`,
        steps: [
          String.raw`$f'(x) = \frac{1}{1 + (1/x)^2}\cdot\left(-\frac{1}{x^2}\right) = \frac{-1/x^2}{(x^2 + 1)/x^2} = -\frac{1}{1 + x^2}$, so $f'(1) = -\frac{1}{2}$.`,
          String.raw`Similarly, $\bigl(\operatorname{arccot}(1/x)\bigr)' = \frac{-1}{1 + (1/x)^2}\cdot\left(-\frac{1}{x^2}\right) = \frac{1}{1 + x^2}$.`,
          String.raw`Thus $g'(x) = \frac{1}{1+x^2} - \frac{1}{1+x^2} = 0$ for every $x \neq 0$.`,
          String.raw`Crucial nuance: $g'(x) = 0$ does not make $g$ a single constant across $x = 0$. For $x > 0$, $\operatorname{arccot}(1/x) = \arctan x$ so $g(x) = 0$; for $x < 0$, $\arctan x \in (-\pi/2, 0)$ while $\operatorname{arccot}(1/x) \in (\pi/2, \pi)$, so $g(x) = -\pi$.`,
        ],
        finalAnswer: String.raw`$f'(x) = -\frac{1}{1+x^2}$, $f'(1) = -\frac{1}{2}$, $g'(x) = 0$ ($x \neq 0$)`,
      },
      {
        id: 'ch3-t5-we4',
        title: String.raw`Endpoint Analysis: $\arcsin(2x^2)$ (Balcı, Problem 4a)`,
        problem: String.raw`Investigate the differentiability of $f(x) = \arcsin(2x^2)$ at $x = \dfrac{1}{\sqrt{2}}$.`,
        steps: [
          String.raw`First determine the domain: $-1 \le 2x^2 \le 1 \implies x^2 \le \frac{1}{2} \implies x \in \left[-\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right]$.`,
          String.raw`On the open interval $\left(-\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)$, the chain rule gives $f'(x) = \frac{4x}{\sqrt{1 - (2x^2)^2}} = \frac{4x}{\sqrt{1 - 4x^4}}$.`,
          String.raw`At $x = \frac{1}{\sqrt{2}}$, the numerator is $2\sqrt{2} \neq 0$ while the denominator is $\sqrt{1 - 1} = 0$, and $f'(x) \to +\infty$ as $x \to (1/\sqrt{2})^-$.`,
          String.raw`Because $f$ is undefined for $x > 1/\sqrt{2}$ and has a vertical tangent from the left, $f'\!\left(\frac{1}{\sqrt{2}}\right)$ does not exist.`,
        ],
        finalAnswer: String.raw`$f'\!\left(\frac{1}{\sqrt{2}}\right)$ does not exist (domain endpoint with vertical tangent).`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t5-q1',
        difficulty: 'Temel',
        prompt: String.raw`Differentiate $y = 5\arctan(3x)$.`,
        hint: String.raw`Use $(\arctan u)' = \frac{u'}{1 + u^2}$ with $u = 3x$.`,
        answer: String.raw`$y' = \frac{15}{1 + 9x^2}$`,
        steps: [
          String.raw`$y' = 5 \cdot \frac{(3x)'}{1 + (3x)^2} = 5 \cdot \frac{3}{1 + 9x^2} = \frac{15}{1 + 9x^2}$.`,
        ],
      },
      {
        id: 'ch3-t5-q2',
        difficulty: 'Orta',
        prompt: String.raw`For $|x| < 1$, differentiate and simplify $y = x\arcsin x + \sqrt{1 - x^2}$.`,
        hint: String.raw`Use the product rule on the first term and the chain rule on the second; the radical fractions cancel.`,
        answer: String.raw`$y' = \arcsin x$`,
        steps: [
          String.raw`$y' = 1\cdot\arcsin x + x\cdot\frac{1}{\sqrt{1 - x^2}} + \frac{-2x}{2\sqrt{1 - x^2}}$.`,
          String.raw`Since $\frac{x}{\sqrt{1-x^2}} - \frac{x}{\sqrt{1-x^2}} = 0$, this simplifies cleanly to $y' = \arcsin x$.`,
        ],
      },
      {
        id: 'ch3-t5-q3',
        difficulty: 'Orta',
        prompt: String.raw`Differentiate $y = \operatorname{arcsec}(x^2)$ for $|x| > 1$.`,
        hint: String.raw`Because $u = x^2 > 0$, we have $|x^2| = x^2$; note that the sign of $x$ remains in the final answer.`,
        answer: String.raw`$y' = \frac{2}{x\sqrt{x^4 - 1}}$`,
        steps: [
          String.raw`Chain rule: $y' = \frac{(x^2)'}{|x^2|\sqrt{(x^2)^2 - 1}} = \frac{2x}{|x^2|\sqrt{x^4 - 1}}$.`,
          String.raw`Since $x^2 > 0$ for $|x| > 1$, replace $|x^2|$ with $x^2$ and cancel one $x$: $y' = \frac{2}{x\sqrt{x^4 - 1}}$.`,
          String.raw`Sanity check: for $x < -1$, $x^2$ decreases while $\operatorname{arcsec}$ increases, so their composition decreases — matching the negative derivative.`,
        ],
      },
      {
        id: 'ch3-t5-q4',
        difficulty: 'İleri',
        prompt: String.raw`Compute $h'(4)$ for $h(x) = 2\arctan\sqrt{\dfrac{2x + 1}{3}}$.`,
        hint: String.raw`Let $u = \sqrt{\frac{2x+1}{3}}$ and evaluate $u(4)$ and $u'(4)$ separately.`,
        answer: String.raw`$h'(4) = \frac{\sqrt{3}}{18}$`,
        steps: [
          String.raw`At $x = 4$, $u(4) = \sqrt{\frac{9}{3}} = \sqrt{3}$ and $u(4)^2 = 3$.`,
          String.raw`Compute $u'(x) = \frac{2/3}{2\sqrt{(2x+1)/3}} = \frac{1}{3\sqrt{(2x+1)/3}}$, so $u'(4) = \frac{1}{3\sqrt{3}}$.`,
          String.raw`Chain rule: $h'(4) = 2 \cdot \frac{1}{1 + u(4)^2} \cdot u'(4) = \frac{2}{1 + 3} \cdot \frac{1}{3\sqrt{3}} = \frac{1}{6\sqrt{3}} = \frac{\sqrt{3}}{18}$.`,
        ],
      },
      {
        id: 'ch3-t5-q5',
        difficulty: 'İleri',
        prompt: String.raw`Compute $g'(0)$ for $g(x) = \dfrac{1}{3}\arcsin\!\left(\dfrac{5\sin x + 4}{5 + 4\sin x}\right)$ and briefly explain why $g'(\pi/2)$ does not exist.`,
        hint: String.raw`Put $u(x) = \frac{5\sin x + 4}{5 + 4\sin x}$ and simplify $u'(x)$ using the quotient rule.`,
        answer: String.raw`$g'(0) = \frac{1}{5}$`,
        steps: [
          String.raw`$u(0) = \frac{0 + 4}{5 + 0} = \frac{4}{5}$, hence $\sqrt{1 - u(0)^2} = \sqrt{1 - \frac{16}{25}} = \sqrt{\frac{9}{25}} = \frac{3}{5}$.`,
          String.raw`Quotient rule: $u'(x) = \frac{5\cos x(5 + 4\sin x) - 4\cos x(5\sin x + 4)}{(5 + 4\sin x)^2} = \frac{(25 - 16)\cos x}{(5 + 4\sin x)^2} = \frac{9\cos x}{(5 + 4\sin x)^2}$.`,
          String.raw`At $x = 0$, $u'(0) = \frac{9 \cdot 1}{5^2} = \frac{9}{25}$.`,
          String.raw`Chain rule: $g'(0) = \frac{1}{3} \cdot \frac{1}{3/5} \cdot \frac{9}{25} = \frac{1}{3} \cdot \frac{5}{3} \cdot \frac{9}{25} = \frac{1}{5}$.`,
          String.raw`At $x = \frac{\pi}{2}$, $u(\pi/2) = \frac{5 + 4}{5 + 4} = 1$, which hits the domain boundary of $\arcsin$, making $\sqrt{1 - u^2} = 0$, so $g'(\pi/2)$ does not exist.`,
        ],
      },
    ],
  },
];
