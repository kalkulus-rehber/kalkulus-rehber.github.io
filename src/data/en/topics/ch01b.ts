import type { TopicContent } from '../../../types/curriculum';

export const CH01B_TOPICS_EN: TopicContent[] = [
  {
    id: 'ch1-t5',
    chapterId: 'ch1',
    number: '1.5',
    title: 'Inverse Trigonometric Functions',
    shortSummary:
      'Domain and range restrictions, arcsin, arccos, arctan, arccot, and algebraic identities.',
    pdfPages: 'Book pp. 63–68',
    blocks: [
      {
        type: 'heading',
        text: 'Why Trigonometric Functions Do Not Have Direct Inverses',
      },
      {
        type: 'paragraph',
        text: String.raw`For a function to have an inverse, it must be both one-to-one and onto. Geometrically, this means every horizontal line may intersect the graph at most once (the horizontal line test). However, $\sin x$, $\cos x$, $\tan x$, and $\cot x$ are periodic: for example, $\sin x = \frac{1}{2}$ has infinitely many solutions such as $\frac{\pi}{6}$, $\frac{5\pi}{6}$, $\frac{13\pi}{6}$, and $-\frac{7\pi}{6}$.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Therefore, none of these functions is one-to-one on its full domain. To define an inverse, we restrict each function to a natural, continuous interval near the origin (its principal branch) over which it sweeps through its entire range once and only once.`,
      },
      {
        type: 'heading',
        text: 'Principal Branches: arcsin, arccos, arctan, and arccot',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Definition of the Inverse Trigonometric Functions',
        body: [
          String.raw`The restricted functions below are bijective, and their inverses are called arcsine, arccosine, arctangent, and arccotangent. Each inverse graph is the reflection of its restricted trigonometric graph across the line $y = x$.`,
          String.raw`Following Mustafa Balcı and standard European/Turkish calculus conventions, the principal range of $\operatorname{arccot}$ is taken to be $(0, \pi)$.`,
        ],
        latex: String.raw`\begin{aligned}
y = \arcsin x &\iff \sin y = x \quad \text{and} \quad y \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right], \; x \in [-1, 1] \\
y = \arccos x &\iff \cos y = x \quad \text{and} \quad y \in [0, \pi], \; x \in [-1, 1] \\
y = \arctan x &\iff \tan y = x \quad \text{and} \quad y \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right), \; x \in \mathbb{R} \\
y = \operatorname{arccot} x &\iff \cot y = x \quad \text{and} \quad y \in (0, \pi), \; x \in \mathbb{R}
\end{aligned}`,
      },
      {
        type: 'table',
        headers: ['Function', 'Domain', 'Range', 'Monotonicity', 'Symmetry / Negative Input'],
        rows: [
          [
            String.raw`$\arcsin x$`,
            String.raw`$[-1, 1]$`,
            String.raw`$\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$`,
            'Strictly increasing',
            String.raw`$\arcsin(-x) = -\arcsin x$ (odd)`,
          ],
          [
            String.raw`$\arccos x$`,
            String.raw`$[-1, 1]$`,
            String.raw`$[0, \pi]$`,
            'Strictly decreasing',
            String.raw`$\arccos(-x) = \pi - \arccos x$`,
          ],
          [
            String.raw`$\arctan x$`,
            String.raw`$\mathbb{R}$`,
            String.raw`$\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$`,
            'Strictly increasing',
            String.raw`$\arctan(-x) = -\arctan x$ (odd)`,
          ],
          [
            String.raw`$\operatorname{arccot} x$`,
            String.raw`$\mathbb{R}$`,
            String.raw`$(0, \pi)$`,
            'Strictly decreasing',
            String.raw`$\operatorname{arccot}(-x) = \pi - \operatorname{arccot} x$`,
          ],
        ],
        caption: 'Summary of domains, ranges, monotonicity, and symmetry of the four main inverse trigonometric functions.',
      },
      {
        type: 'paragraph',
        text: String.raw`A quick quadrant check is very helpful: for any positive input, all four functions return an angle in Quadrant I ($\left[0, \frac{\pi}{2}\right]$). For a negative input, $\arcsin$ and $\arctan$ go to Quadrant IV ($\left[-\frac{\pi}{2}, 0\right)$), whereas $\arccos$ and $\operatorname{arccot}$ go to Quadrant II ($\left(\frac{\pi}{2}, \pi\right]$).`,
      },
      {
        type: 'heading',
        text: 'The Biggest Trap: Cancellation in Compositions',
      },
      {
        type: 'paragraph',
        text: String.raw`When the trigonometric function is on the outside and the inverse is on the inside, the inner value is guaranteed to lie in the valid principal range, so cancellation holds unconditionally:`,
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
        title: 'Warning: arcsin(sin x) = x Is Not Always True',
        body: [
          String.raw`When the inverse function is on the outside, the output must land inside its principal range. Therefore, $\arcsin(\sin x) = x$ holds only when $x \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.`,
          String.raw`For instance, at $x = \frac{5\pi}{6}$ we have $\sin\frac{5\pi}{6} = \frac{1}{2}$, so $\arcsin\left(\sin\frac{5\pi}{6}\right) = \arcsin\frac{1}{2} = \frac{\pi}{6} \neq \frac{5\pi}{6}$.`,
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
        text: 'Cofunction Identities and the Right-Triangle Method',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Complementary Inverse Trigonometric Identities',
        body: [
          String.raw`To prove the first identity, let $u = \arcsin x$. Then $\sin u = x$ and $u \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$. Thus $\cos\left(\frac{\pi}{2} - u\right) = \sin u = x$. Moreover, $0 \le \frac{\pi}{2} - u \le \pi$, so by the definition of $\arccos$ we have $\frac{\pi}{2} - u = \arccos x$, giving $\arcsin x + \arccos x = \frac{\pi}{2}$. The second identity follows in the same way.`,
        ],
        latex: String.raw`\begin{aligned}
\arcsin x + \arccos x &= \frac{\pi}{2}, \qquad x \in [-1, 1] \\
\arctan x + \operatorname{arccot} x &= \frac{\pi}{2}, \qquad x \in \mathbb{R}
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`When simplifying mixed expressions such as $\sin(\arccos x)$ or $\cos(\arctan x)$, the safest strategy is to name the inner angle $\theta$, record its principal interval to lock down the sign, and then apply a Pythagorean identity (or right triangle).`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Four Steps for Mixed Expressions',
        body: [
          String.raw`1. Set $\theta$ equal to the inner inverse trigonometric expression and state its principal interval.`,
          String.raw`2. Use that interval to determine the sign of the outer trigonometric function.`,
          String.raw`3. Compute its magnitude via $\sin^2\theta + \cos^2\theta = 1$ or $1 + \tan^2\theta = \sec^2\theta$ (or a right triangle).`,
          String.raw`4. Combine sign and magnitude; keep absolute values whenever the sign depends on $x$.`,
        ],
        latex: String.raw`\sin(\arccos x) = \sqrt{1 - x^2}, \quad \cos(\arcsin x) = \sqrt{1 - x^2} \quad (x \in [-1, 1])`,
      },
      {
        type: 'heading',
        text: 'Notation Note: Inverse vs. Reciprocal',
      },
      {
        type: 'paragraph',
        text: String.raw`Many textbooks write $\sin^{-1} x$ for $\arcsin x$. This notation denotes the compositional inverse, never the reciprocal $\frac{1}{\sin x} = \csc x$. To avoid ambiguity, this guide uses $\arcsin, \arccos, \arctan, \operatorname{arccot}$ consistently.`,
      },
      {
        type: 'formula',
        latex: String.raw`\sin(\arctan x) = \frac{x}{\sqrt{1 + x^2}}, \qquad \cos(\arctan x) = \frac{1}{\sqrt{1 + x^2}} \qquad (\forall x \in \mathbb{R})`,
        caption: String.raw`Because $\theta = \arctan x \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ implies $\cos\theta > 0$, no absolute value is needed in the denominator.`,
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t5-ex1',
        title: 'Principal Values and the Composition Trap',
        problem: String.raw`Evaluate $\arcsin\!\left(-\frac{\sqrt{3}}{2}\right) + \arccos\!\left(-\frac{\sqrt{2}}{2}\right) + \operatorname{arccot}\!\left(-\frac{1}{\sqrt{3}}\right) + \arcsin\!\left(\sin\frac{5\pi}{6}\right)$.`,
        steps: [
          String.raw`1. By definition, $\arcsin\!\left(-\frac{\sqrt{3}}{2}\right)$ is the unique angle $u \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ with $\sin u = -\frac{\sqrt{3}}{2}$, so $u = -\frac{\pi}{3}$.`,
          String.raw`2. Using the negative-input rule, $\arccos\!\left(-\frac{\sqrt{2}}{2}\right) = \pi - \arccos\frac{\sqrt{2}}{2} = \pi - \frac{\pi}{4} = \frac{3\pi}{4}$.`,
          String.raw`3. Similarly, $\operatorname{arccot}\!\left(-\frac{1}{\sqrt{3}}\right) = \pi - \operatorname{arccot}\frac{1}{\sqrt{3}} = \pi - \frac{\pi}{3} = \frac{2\pi}{3}$ in $(0, \pi)$.`,
          String.raw`4. For $\arcsin\!\left(\sin\frac{5\pi}{6}\right)$, note $\frac{5\pi}{6} \notin \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$. First evaluate $\sin\frac{5\pi}{6} = \sin\left(\pi - \frac{\pi}{6}\right) = \frac{1}{2}$, then $\arcsin\frac{1}{2} = \frac{\pi}{6}$.`,
          String.raw`5. Sum over the common denominator $12$: $-\frac{4\pi}{12} + \frac{9\pi}{12} + \frac{8\pi}{12} + \frac{2\pi}{12} = \frac{15\pi}{12} = \frac{5\pi}{4}$.`,
        ],
        finalAnswer: String.raw`$\frac{5\pi}{4}$`,
      },
      {
        id: 'ch1-t5-ex2',
        title: 'Algebraic Forms of Mixed Expressions',
        problem: String.raw`Write $\tan(\arcsin x)$ for $x \in (-1, 1)$ and $\cos(2\arctan x)$ for $x \in \mathbb{R}$ as algebraic expressions.`,
        steps: [
          String.raw`1. For the first expression, let $\theta = \arcsin x$. Then $\sin\theta = x$ and $\theta \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.`,
          String.raw`2. On this open interval $\cos\theta > 0$, so the Pythagorean identity gives $\cos\theta = +\sqrt{1 - \sin^2\theta} = \sqrt{1 - x^2}$.`,
          String.raw`3. By definition, $\tan(\arcsin x) = \frac{\sin\theta}{\cos\theta} = \frac{x}{\sqrt{1 - x^2}}$.`,
          String.raw`4. For the second expression, let $\varphi = \arctan x$, so $\tan\varphi = x$ and $\cos\varphi > 0$.`,
          String.raw`5. From $1 + \tan^2\varphi = \frac{1}{\cos^2\varphi}$, we get $\cos^2\varphi = \frac{1}{1 + x^2}$.`,
          String.raw`6. Using the double-angle formula: $\cos(2\varphi) = 2\cos^2\varphi - 1 = \frac{2}{1 + x^2} - 1 = \frac{1 - x^2}{1 + x^2}$.`,
        ],
        finalAnswer: String.raw`$\tan(\arcsin x) = \frac{x}{\sqrt{1 - x^2}}, \quad \cos(2\arctan x) = \frac{1 - x^2}{1 + x^2}$`,
      },
      {
        id: 'ch1-t5-ex3',
        title: 'Classic Sum Identity: arctan(1/2) + arctan(1/3)',
        problem: String.raw`Prove that $\arctan\frac{1}{2} + \arctan\frac{1}{3} = \frac{\pi}{4}$, making sure to verify the angle interval.`,
        steps: [
          String.raw`1. Set $\alpha = \arctan\frac{1}{2}$ and $\beta = \arctan\frac{1}{3}$, so $\tan\alpha = \frac{1}{2}$ and $\tan\beta = \frac{1}{3}$.`,
          String.raw`2. Apply the tangent sum formula: $\tan(\alpha + \beta) = \frac{\tan\alpha + \tan\beta}{1 - \tan\alpha\tan\beta} = \frac{\frac{1}{2} + \frac{1}{3}}{1 - \frac{1}{6}} = \frac{\frac{5}{6}}{\frac{5}{6}} = 1$.`,
          String.raw`3. Knowing $\tan(\alpha + \beta) = 1$ alone is insufficient; we must check the range of $\alpha + \beta$. Since $\tan$ is increasing on $\left(0, \frac{\pi}{2}\right)$ and $0 < \frac{1}{3} < \frac{1}{2} < 1 = \tan\frac{\pi}{4}$, we obtain $0 < \beta < \alpha < \frac{\pi}{4}$.`,
          String.raw`4. Adding the inequalities yields $0 < \alpha + \beta < \frac{\pi}{2}$.`,
          String.raw`5. The unique angle in $\left(0, \frac{\pi}{2}\right)$ with tangent equal to $1$ is $\frac{\pi}{4}$, so $\alpha + \beta = \frac{\pi}{4}$.`,
        ],
        finalAnswer: String.raw`$\arctan\frac{1}{2} + \arctan\frac{1}{3} = \frac{\pi}{4}$`,
      },
      {
        id: 'ch1-t5-ex4',
        title: 'Domain of a Composite Inverse Trigonometric Function',
        problem: String.raw`Find the maximal domain of $f(x) = \arcsin\!\left(\frac{2x - 1}{3}\right) + \arccos(x^2 - 1)$.`,
        steps: [
          String.raw`1. Both terms must be defined simultaneously.`,
          String.raw`2. From the first term, $-1 \le \frac{2x - 1}{3} \le 1 \implies -3 \le 2x - 1 \le 3 \implies -2 \le 2x \le 4 \implies -1 \le x \le 2$.`,
          String.raw`3. From the second term, $-1 \le x^2 - 1 \le 1 \implies 0 \le x^2 \le 2$.`,
          String.raw`4. Since $x^2 \ge 0$ holds for all real $x$, $x^2 \le 2$ gives $|x| \le \sqrt{2}$, i.e., $-\sqrt{2} \le x \le \sqrt{2}$.`,
          String.raw`5. Intersect the two intervals: $[-1, 2] \cap [-\sqrt{2}, \sqrt{2}]$. Because $-\sqrt{2} \approx -1.41 < -1$ and $\sqrt{2} \approx 1.41 < 2$, the domain is $[-1, \sqrt{2}]$.`,
        ],
        finalAnswer: String.raw`$[-1, \sqrt{2}]$`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t5-try1',
        difficulty: 'Temel',
        prompt: String.raw`Evaluate $\arcsin\!\left(\sin\frac{7\pi}{6}\right) + \arctan\!\left(\tan\frac{3\pi}{4}\right)$.`,
        hint: String.raw`Compute the inner $\sin\frac{7\pi}{6}$ and $\tan\frac{3\pi}{4}$ values first, then return to the principal ranges.`,
        answer: String.raw`$-\frac{5\pi}{12}$`,
        steps: [
          String.raw`$\sin\frac{7\pi}{6} = -\frac{1}{2}$, so $\arcsin\!\left(-\frac{1}{2}\right) = -\frac{\pi}{6}$ (inside $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$).`,
          String.raw`$\tan\frac{3\pi}{4} = -1$, so $\arctan(-1) = -\frac{\pi}{4}$ (inside $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$).`,
          String.raw`Sum: $-\frac{\pi}{6} - \frac{\pi}{4} = -\frac{2\pi + 3\pi}{12} = -\frac{5\pi}{12}$.`,
        ],
      },
      {
        id: 'ch1-t5-try2',
        difficulty: 'Orta',
        prompt: String.raw`Find the exact value of $\sin\!\left(\arccos\!\left(-\frac{3}{5}\right) + \arcsin\!\left(\frac{5}{13}\right)\right)$.`,
        hint: String.raw`Let $\alpha = \arccos(-3/5)$ and $\beta = \arcsin(5/13)$, then apply the sine addition formula.`,
        answer: String.raw`$\frac{33}{65}$`,
        steps: [
          String.raw`$\alpha = \arccos\!\left(-\frac{3}{5}\right) \in \left(\frac{\pi}{2}, \pi\right)$, so $\cos\alpha = -\frac{3}{5}$ and $\sin\alpha = +\sqrt{1 - \frac{9}{25}} = \frac{4}{5}$.`,
          String.raw`$\beta = \arcsin\!\left(\frac{5}{13}\right) \in \left(0, \frac{\pi}{2}\right)$, so $\sin\beta = \frac{5}{13}$ and $\cos\beta = +\sqrt{1 - \frac{25}{169}} = \frac{12}{13}$.`,
          String.raw`Addition formula: $\sin(\alpha+\beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta = \frac{4}{5}\cdot\frac{12}{13} + \left(-\frac{3}{5}\right)\cdot\frac{5}{13} = \frac{48 - 15}{65} = \frac{33}{65}$.`,
        ],
      },
      {
        id: 'ch1-t5-try3',
        difficulty: 'Orta',
        prompt: String.raw`Find the maximal domain of $f(x) = \sqrt{\arccos\!\left(\frac{x - 1}{2}\right) - \frac{\pi}{3}}$.`,
        hint: String.raw`Keep the argument of $\arccos$ in $[-1, 1]$ and remember that $\cos$ is decreasing on $[0, \pi]$.`,
        answer: String.raw`$[-1, 2]$`,
        steps: [
          String.raw`For $\arccos$ to be defined: $-1 \le \frac{x - 1}{2} \le 1 \implies -2 \le x - 1 \le 2 \implies -1 \le x \le 3$.`,
          String.raw`For the square root to be defined: $\arccos\!\left(\frac{x - 1}{2}\right) \ge \frac{\pi}{3}$.`,
          String.raw`Since $\cos$ is strictly decreasing on $[0, \pi]$, applying $\cos$ reverses the inequality: $\frac{x - 1}{2} \le \cos\frac{\pi}{3} = \frac{1}{2} \implies x \le 2$.`,
          String.raw`Intersection: $[-1, 3] \cap (-\infty, 2] = [-1, 2]$.`,
        ],
      },
      {
        id: 'ch1-t5-try4',
        difficulty: 'İleri',
        prompt: String.raw`Prove that $\arctan(2) + \arctan(3) = \frac{3\pi}{4}$, explicitly explaining why the answer is not $-\frac{\pi}{4}$.`,
        hint: String.raw`After obtaining $\tan(\alpha+\beta) = -1$, use the fact that both $\alpha$ and $\beta$ lie in $\left(\frac{\pi}{4}, \frac{\pi}{2}\right)$.`,
        answer: String.raw`$\frac{3\pi}{4}$`,
        steps: [
          String.raw`Set $\alpha = \arctan(2)$ and $\beta = \arctan(3)$. Then $\tan(\alpha + \beta) = \frac{2 + 3}{1 - 2\cdot 3} = \frac{5}{-5} = -1$.`,
          String.raw`This implies $\alpha + \beta = -\frac{\pi}{4} + k\pi$ for some integer $k$, which must be fixed by checking the angle range.`,
          String.raw`Because $\tan\frac{\pi}{4} = 1 < 2 < 3$ and $\tan$ is increasing on $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, we have $\frac{\pi}{4} < \alpha < \frac{\pi}{2}$ and $\frac{\pi}{4} < \beta < \frac{\pi}{2}$.`,
          String.raw`Adding gives $\frac{\pi}{2} < \alpha + \beta < \pi$, where the only solution to $\tan = -1$ is $k = 1$, namely $\alpha + \beta = \frac{3\pi}{4}$.`,
        ],
      },
    ],
  },
  {
    id: 'ch1-t6',
    chapterId: 'ch1',
    number: '1.6',
    title: 'Exponential and Logarithmic Functions',
    shortSummary:
      'Curves of a^x and e^x, logarithm laws, change of base, and symmetry across y = x.',
    pdfPages: 'Book pp. 69–73',
    blocks: [
      {
        type: 'heading',
        text: 'The Exponential Function and Why the Base Matters',
      },
      {
        type: 'paragraph',
        text: String.raw`Functions of the form $f(x) = a^x$, where the variable sits in the exponent rather than the base, model exponential growth and decay. The conditions $a > 0$ and $a \neq 1$ are essential: if $a < 0$, expressions like $(-2)^{1/2} = \sqrt{-2}$ fail to be real; if $a = 0$, $0^{-1}$ is undefined; and if $a = 1$, $f(x) = 1$ is constant and not invertible.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Exponential Function and Euler’s Number e',
        body: [
          String.raw`For $a \in (0, 1) \cup (1, +\infty)$, $f: \mathbb{R} \to (0, +\infty)$ defined by $f(x) = a^x$ is called the exponential function with base $a$. Every such graph passes through $(0, 1)$ and has the horizontal asymptote $y = 0$.`,
          String.raw`In calculus, the most natural base is the irrational number $e \approx 2.7182818\dots$, and $f(x) = e^x$ is called the natural exponential function.`,
        ],
        latex: String.raw`f(x) = a^x \quad (a > 0, \; a \neq 1), \qquad f(\mathbb{R}) = (0, +\infty)`,
      },
      {
        type: 'heading',
        text: 'Logarithm as the Inverse and Symmetry Across y = x',
      },
      {
        type: 'paragraph',
        text: String.raw`Since $a^x$ is strictly increasing when $a > 1$ and strictly decreasing when $0 < a < 1$, it is bijective from $\mathbb{R}$ onto $(0, +\infty)$ in both cases. Its inverse is the base-$a$ logarithm, written $\log_a x$. The base-$e$ logarithm is denoted $\ln x$ (natural logarithm), and the base-$10$ logarithm is often written $\log x$ (common logarithm).`,
      },
      {
        type: 'diagram',
        diagramId: 'exp-ln-symmetry',
        caption: String.raw`Reflection symmetry of $y = e^x$ and its inverse $y = \ln x$ across $y = x$: $(0,1) \leftrightarrow (1,0)$ and horizontal asymptote $y = 0 \leftrightarrow$ vertical asymptote $x = 0$.`,
      },
      {
        type: 'table',
        headers: ['Property', String.raw`$a^x$ ($a > 1$)`, String.raw`$a^x$ ($0 < a < 1$)`, String.raw`$\log_a x$ ($a > 1$)`, String.raw`$\log_a x$ ($0 < a < 1$)`],
        rows: [
          ['Domain', String.raw`$\mathbb{R}$`, String.raw`$\mathbb{R}$`, String.raw`$(0, +\infty)$`, String.raw`$(0, +\infty)$`],
          ['Range', String.raw`$(0, +\infty)$`, String.raw`$(0, +\infty)$`, String.raw`$\mathbb{R}$`, String.raw`$\mathbb{R}$`],
          ['Monotonicity', 'Strictly increasing', 'Strictly decreasing', 'Strictly increasing', 'Strictly decreasing'],
          ['Asymptote', String.raw`$y = 0$ (horizontal)`, String.raw`$y = 0$ (horizontal)`, String.raw`$x = 0$ (vertical)`, String.raw`$x = 0$ (vertical)`],
          ['Key Point', String.raw`$(0, 1)$`, String.raw`$(0, 1)$`, String.raw`$(1, 0)$`, String.raw`$(1, 0)$`],
        ],
        caption: 'Comparison of exponential and logarithmic functions for bases greater than 1 and between 0 and 1.',
      },
      {
        type: 'heading',
        text: 'Deriving Logarithm Rules from Exponent Rules',
      },
      {
        type: 'paragraph',
        text: String.raw`Rather than memorizing logarithm identities in isolation, view them as direct translations of the laws of exponents. Assume $a > 0$, $a \neq 1$, $x > 0$, and $y > 0$:`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Core Logarithm Laws and Step-by-Step Proofs',
        body: [
          String.raw`1. $a^0 = 1 \implies \log_a 1 = 0$, and $a^1 = a \implies \log_a a = 1$.`,
          String.raw`2. Product rule: let $u = \log_a x$ and $v = \log_a y$, so $a^u = x$ and $a^v = y$. Multiplying gives $xy = a^u a^v = a^{u+v}$; converting back yields $\log_a(xy) = u + v = \log_a x + \log_a y$.`,
          String.raw`3. Quotient rule: with the same notation, $\frac{x}{y} = \frac{a^u}{a^v} = a^{u-v}$, so $\log_a\left(\frac{x}{y}\right) = u - v = \log_a x - \log_a y$.`,
          String.raw`4. Power rule: from $a^u = x$, raising both sides to any real power $k$ gives $x^k = (a^u)^k = a^{ku}$, hence $\log_a(x^k) = ku = k\log_a x$.`,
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
        text: 'Change-of-Base Formula',
      },
      {
        type: 'paragraph',
        text: String.raw`In algebra and calculus we frequently rewrite logarithms in a common base (especially base $e$). For $a, c > 0$, $a, c \neq 1$, and $b > 0$, set $u = \log_a b$ and $v = \log_c a$. Then $a^u = b$ and $c^v = a$. Substituting the second equation into the first yields $(c^v)^u = c^{uv} = b$, which means $\log_c b = uv = \log_a b \cdot \log_c a$. Since $a \neq 1$, we have $\log_c a \neq 0$, so dividing both sides completes the proof.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\log_a b &= \frac{\log_c b}{\log_c a} \qquad (\text{general change of base}) \\
\log_a b &= \frac{1}{\log_b a} \qquad (\text{setting } c = b, \; b \neq 1) \\
\log_{a^n}(b^m) &= \frac{m}{n}\log_a b \qquad (n \neq 0, \; b > 0)
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Three Common Pitfalls',
        body: [
          String.raw`1. A logarithm does not distribute over addition: $\log_a(x + y) \neq \log_a x + \log_a y$.`,
          String.raw`2. Pulling out an even exponent requires absolute value: $\ln(x^2) = 2\ln|x|$ for $x \neq 0$. You may drop the bars only when $x > 0$ is known.`,
          String.raw`3. When solving logarithmic equations, every candidate root must be checked against the domain of the original unsimplified equation.`,
        ],
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Direction Rule for Inequalities',
        body: [
          String.raw`If $a > 1$, both functions are strictly increasing, preserving direction: $a^u < a^v \iff u < v$ and $\log_a u < \log_a v \iff 0 < u < v$.`,
          String.raw`If $0 < a < 1$, both functions are strictly decreasing, reversing direction: $a^u < a^v \iff u > v$ and $\log_a u < \log_a v \iff u > v > 0$.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t6-ex1',
        title: 'Change of Base and Simplification',
        problem: String.raw`Evaluate $\log_8 4 + \log_{1/3}\!\left(\frac{1}{9}\right) - \log_4 32$ and $\log_2 3 \cdot \log_3 5 \cdot \log_5 8$.`,
        steps: [
          String.raw`1. $\log_8 4 = \log_{2^3}(2^2) = \frac{2}{3}\log_2 2 = \frac{2}{3}$.`,
          String.raw`2. $\log_{1/3}\!\left(\frac{1}{9}\right) = \log_{3^{-1}}(3^{-2}) = \frac{-2}{-1}\log_3 3 = 2$.`,
          String.raw`3. $\log_4 32 = \log_{2^2}(2^5) = \frac{5}{2}\log_2 2 = \frac{5}{2}$.`,
          String.raw`4. First expression: $\frac{2}{3} + 2 - \frac{5}{2} = \frac{4 + 12 - 15}{6} = \frac{1}{6}$.`,
          String.raw`5. Convert every factor in the second expression to natural logs: $\frac{\ln 3}{\ln 2} \cdot \frac{\ln 5}{\ln 3} \cdot \frac{\ln 8}{\ln 5} = \frac{\ln 8}{\ln 2} = \log_2 8 = 3$.`,
        ],
        finalAnswer: String.raw`$\frac{1}{6} \quad \text{and} \quad 3$`,
      },
      {
        id: 'ch1-t6-ex2',
        title: 'Logarithmic Equation with Extraneous Root Check',
        problem: String.raw`Solve $\ln(x - 1) + \ln(x - 4) = \ln(2x - 2)$.`,
        steps: [
          String.raw`1. Determine the domain first: $x - 1 > 0$, $x - 4 > 0$, and $2x - 2 > 0$. Their intersection is $x > 4$.`,
          String.raw`2. Combine the left-hand side via the product rule: $\ln[(x - 1)(x - 4)] = \ln(2x - 2)$.`,
          String.raw`3. Because $\ln$ is one-to-one, equate the arguments: $(x - 1)(x - 4) = 2(x - 1)$.`,
          String.raw`4. Move all terms to one side and factor (do not divide by $x - 1$): $(x - 1)(x - 4 - 2) = 0 \implies (x - 1)(x - 6) = 0$.`,
          String.raw`5. Candidate solutions are $x = 1$ and $x = 6$. Since $x > 4$ is required, $x = 1$ is extraneous and rejected; only $x = 6$ remains.`,
          String.raw`6. Verification: $\ln(5) + \ln(2) = \ln(10) = \ln(2\cdot 6 - 2)$.`,
        ],
        finalAnswer: String.raw`$x = 6$`,
      },
      {
        id: 'ch1-t6-ex3',
        title: 'Exponential Equations Reducible to Quadratics',
        problem: String.raw`Solve $e^{2x} - 5e^x + 6 = 0$ and $2^{2x+1} - 9 \cdot 2^x + 4 = 0$.`,
        steps: [
          String.raw`1. In the first equation, substitute $t = e^x$ ($t > 0$): $t^2 - 5t + 6 = 0 \implies (t - 2)(t - 3) = 0$.`,
          String.raw`2. Both roots are positive, giving $e^x = 2 \implies x = \ln 2$ and $e^x = 3 \implies x = \ln 3$.`,
          String.raw`3. In the second equation, rewrite $2^{2x+1} = 2\cdot (2^x)^2$ and set $u = 2^x$ ($u > 0$): $2u^2 - 9u + 4 = 0$.`,
          String.raw`4. Factor: $(2u - 1)(u - 4) = 0 \implies u = \frac{1}{2}$ or $u = 4$.`,
          String.raw`5. Substitute back: $2^x = 2^{-1} \implies x = -1$ and $2^x = 2^2 \implies x = 2$.`,
        ],
        finalAnswer: String.raw`$\{\ln 2, \ln 3\} \quad \text{and} \quad \{-1, 2\}$`,
      },
      {
        id: 'ch1-t6-ex4',
        title: 'Mustafa Balcı-Style Logarithmic Functional Identity',
        problem: String.raw`Find the domain of $f(x) = \ln\!\left(\frac{1 - x}{1 + x}\right)$, and prove that for all $a, b \in (-1, 1)$, $f(a) + f(b) = f\!\left(\frac{a + b}{1 + ab}\right)$.`,
        steps: [
          String.raw`1. We need $\frac{1 - x}{1 + x} > 0$. The critical points are $-1$ and $1$, and a sign chart gives $x \in (-1, 1)$.`,
          String.raw`2. Check that $\frac{a+b}{1+ab}$ stays inside $(-1, 1)$: since $(1-a)(1-b) > 0$, we have $1 + ab > a + b$; since $(1+a)(1+b) > 0$, we have $1 + ab > -(a + b)$. Also $1 + ab > 0$, so $-1 < \frac{a+b}{1+ab} < 1$.`,
          String.raw`3. Apply the product rule: $f(a) + f(b) = \ln\!\left(\frac{1 - a}{1 + a} \cdot \frac{1 - b}{1 + b}\right) = \ln\!\left(\frac{1 - (a + b) + ab}{1 + (a + b) + ab}\right)$.`,
          String.raw`4. Divide numerator and denominator by $1 + ab > 0$: $\ln\!\left(\frac{1 - \frac{a + b}{1 + ab}}{1 + \frac{a + b}{1 + ab}}\right) = f\!\left(\frac{a + b}{1 + ab}\right)$.`,
        ],
        finalAnswer: String.raw`$D_f = (-1, 1) \quad \text{and} \quad f(a) + f(b) = f\!\left(\frac{a + b}{1 + ab}\right)$`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t6-try1',
        difficulty: 'Temel',
        prompt: String.raw`Solve $\log_3(2x - 1) = 2$ and evaluate $9^{\log_3 5}$.`,
        hint: String.raw`Rewrite the first equation in exponential form; in the second, substitute $9 = 3^2$.`,
        answer: String.raw`$x = 5 \quad \text{and} \quad 25$`,
        steps: [
          String.raw`$\log_3(2x - 1) = 2 \iff 2x - 1 = 3^2 = 9 \implies 2x = 10 \implies x = 5$. Check: $2(5) - 1 = 9 > 0$.`,
          String.raw`$9^{\log_3 5} = (3^2)^{\log_3 5} = (3^{\log_3 5})^2 = 5^2 = 25$.`,
        ],
      },
      {
        id: 'ch1-t6-try2',
        difficulty: 'Orta',
        prompt: String.raw`Find the maximal domain of $f(x) = \sqrt{\log_{1/2}(x - 3)}$.`,
        hint: String.raw`Require the radicand to be $\ge 0$ and remember that base $\frac{1}{2} \in (0, 1)$ reverses inequalities.`,
        answer: String.raw`$(3, 4]$`,
        steps: [
          String.raw`Logarithm domain: $x - 3 > 0 \implies x > 3$.`,
          String.raw`Square root domain: $\log_{1/2}(x - 3) \ge 0 = \log_{1/2} 1$.`,
          String.raw`Since the base $\frac{1}{2} < 1$, reverse the inequality: $x - 3 \le 1 \implies x \le 4$.`,
          String.raw`Intersection: $(3, +\infty) \cap (-\infty, 4] = (3, 4]$.`,
        ],
      },
      {
        id: 'ch1-t6-try3',
        difficulty: 'Orta',
        prompt: String.raw`Solve $\log_2(x + 2) + \log_2(x - 1) = 2$.`,
        hint: String.raw`Record the domain condition $x > 1$ before combining with the product rule.`,
        answer: String.raw`$x = 2$`,
        steps: [
          String.raw`Domain: $x + 2 > 0$ and $x - 1 > 0 \implies x > 1$.`,
          String.raw`Product rule: $\log_2[(x + 2)(x - 1)] = 2 \implies (x + 2)(x - 1) = 4$.`,
          String.raw`Expand and factor: $x^2 + x - 6 = 0 \implies (x + 3)(x - 2) = 0$.`,
          String.raw`Since $x > 1$, reject $x = -3$; the unique solution is $x = 2$.`,
        ],
      },
      {
        id: 'ch1-t6-try4',
        difficulty: 'İleri',
        prompt: String.raw`Prove by contradiction that $\log_2 3$ is irrational.`,
        hint: String.raw`Assume $\log_2 3 = \frac{m}{n}$ with positive integers $m, n$, rewrite exponentially, and compare parity.`,
        answer: String.raw`Contradiction: $2^m$ is even while $3^n$ is odd.`,
        steps: [
          String.raw`Since $\log_2 3 > \log_2 1 = 0$, if $\log_2 3$ were rational we could write $\log_2 3 = \frac{m}{n}$ for some positive integers $m, n$.`,
          String.raw`Converting to exponential form yields $2^{m/n} = 3$.`,
          String.raw`Raising both sides to the $n$-th power gives $2^m = 3^n$.`,
          String.raw`Because $m \ge 1$, the left-hand side $2^m$ is even; because $n \ge 1$, the right-hand side $3^n$ is odd.`,
          String.raw`An even integer cannot equal an odd integer, a contradiction. Hence $\log_2 3$ is irrational.`,
        ],
      },
    ],
  },
  {
    id: 'ch1-t7',
    chapterId: 'ch1',
    number: '1.7',
    title: 'Hyperbolic Functions and Their Inverses',
    shortSummary:
      'Definitions of sinh, cosh, tanh, core identities, and logarithmic formulas for inverse hyperbolic functions.',
    pdfPages: 'Book pp. 73–80',
    blocks: [
      {
        type: 'heading',
        text: String.raw`Motivation: Splitting $e^x$ into Its Even and Odd Parts`,
      },
      {
        type: 'paragraph',
        text: String.raw`Following Mustafa Balcı’s clean approach, recall that every function can be decomposed uniquely as the sum of an even function and an odd function. Applying this decomposition to $f(x) = e^x$ produces the hyperbolic cosine ($\cosh$) and hyperbolic sine ($\sinh$) naturally:`,
      },
      {
        type: 'formula',
        latex: String.raw`e^x = \underbrace{\frac{e^x + e^{-x}}{2}}_{\cosh x \text{ (even)}} + \underbrace{\frac{e^x - e^{-x}}{2}}_{\sinh x \text{ (odd)}}`,
        caption: String.raw`Similarly, $e^{-x} = \cosh x - \sinh x$. Physically, a uniform flexible cable hanging under its own weight adopts the catenary curve $y = a\cosh(x/a)$.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'The Six Hyperbolic Functions',
        body: [
          String.raw`The remaining four hyperbolic functions are defined as exact analogues of trigonometric ratios. Some Turkish and European texts (including Mustafa Balcı) also write $\operatorname{sh}, \operatorname{ch}, \operatorname{th}, \operatorname{cth}$ as shorthand.`,
        ],
        latex: String.raw`\begin{aligned}
\sinh x &= \frac{e^x - e^{-x}}{2}, & \cosh x &= \frac{e^x + e^{-x}}{2} \\
\tanh x &= \frac{\sinh x}{\cosh x} = \frac{e^x - e^{-x}}{e^x + e^{-x}}, & \coth x &= \frac{\cosh x}{\sinh x} = \frac{e^x + e^{-x}}{e^x - e^{-x}} \quad (x \neq 0) \\
\operatorname{sech} x &= \frac{1}{\cosh x} = \frac{2}{e^x + e^{-x}}, & \operatorname{csch} x &= \frac{1}{\sinh x} = \frac{2}{e^x - e^{-x}} \quad (x \neq 0)
\end{aligned}`,
      },
      {
        type: 'table',
        headers: ['Function', 'Domain', 'Range', 'Parity', 'Behavior'],
        rows: [
          [String.raw`$\sinh x$`, String.raw`$\mathbb{R}$`, String.raw`$\mathbb{R}$`, 'Odd', String.raw`Strictly increasing on $\mathbb{R}$`],
          [String.raw`$\cosh x$`, String.raw`$\mathbb{R}$`, String.raw`$[1, +\infty)$`, 'Even', String.raw`Increasing on $[0, \infty)$, decreasing on $(-\infty, 0]$`],
          [String.raw`$\tanh x$`, String.raw`$\mathbb{R}$`, String.raw`$(-1, 1)$`, 'Odd', String.raw`Increasing on $\mathbb{R}$; asymptotes $y = \pm 1$`],
          [String.raw`$\coth x$`, String.raw`$\mathbb{R}\setminus\{0\}$`, String.raw`$(-\infty, -1) \cup (1, +\infty)$`, 'Odd', String.raw`Decreasing on $(-\infty, 0)$ and $(0, \infty)$`],
          [String.raw`$\operatorname{sech} x$`, String.raw`$\mathbb{R}$`, String.raw`$(0, 1]$`, 'Even', String.raw`Decreasing on $[0, \infty)$; asymptote $y = 0$`],
          [String.raw`$\operatorname{csch} x$`, String.raw`$\mathbb{R}\setminus\{0\}$`, String.raw`$\mathbb{R}\setminus\{0\}$`, 'Odd', String.raw`Decreasing on $(-\infty, 0)$ and $(0, \infty)$`],
        ],
        caption: 'Domains, ranges, parity, and monotonicity of the six hyperbolic functions.',
      },
      {
        type: 'heading',
        text: 'Core Identity: cosh²x - sinh²x = 1 and the Hyperbola Analogy',
      },
      {
        type: 'paragraph',
        text: String.raw`Just as $(\cos t, \sin t)$ traces the unit circle $x^2 + y^2 = 1$ via $\cos^2 t + \sin^2 t = 1$, let us compute the difference of squares for $(\cosh t, \sinh t)$:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\cosh^2 x - \sinh^2 x &= \left(\frac{e^x + e^{-x}}{2}\right)^2 - \left(\frac{e^x - e^{-x}}{2}\right)^2 \\
&= \frac{(e^{2x} + 2 + e^{-2x}) - (e^{2x} - 2 + e^{-2x})}{4} = \frac{4}{4} = 1
\end{aligned}`,
        caption: String.raw`The same identity follows in one line from $(\cosh x + \sinh x)(\cosh x - \sinh x) = e^x \cdot e^{-x} = 1$. Since $\cosh x \ge 1$, the point $(\cosh x, \sinh x)$ sweeps out the right branch of the unit hyperbola $x^2 - y^2 = 1$ — hence the name "hyperbolic".`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Key Hyperbolic Identities',
        body: [
          String.raw`Dividing the core identity by $\cosh^2 x$ and $\sinh^2 x$ yields the two quotient identities; expanding $e^{x+y}$ produces the addition and double-angle formulas.`,
          String.raw`A quick check (Osborn’s rule): in any trigonometric identity, negate every term containing a product of two sines (or equivalent) to obtain its hyperbolic counterpart.`,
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
        text: 'Inverse Hyperbolic Functions and Full Logarithmic Derivations',
      },
      {
        type: 'paragraph',
        text: String.raw`Because $\sinh$ and $\tanh$ are strictly increasing on all of $\mathbb{R}$, they are invertible directly. Since $\cosh$ and $\operatorname{sech}$ are even, they are restricted to $[0, +\infty)$. Because hyperbolic functions are built from $e^x$, their inverses admit closed logarithmic formulas. Let us derive the three primary ones step by step.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: '1) Derivation of arcsinh x (for all x ∈ ℝ)',
        body: [
          String.raw`Write $y = \operatorname{arcsinh} x \iff x = \sinh y = \frac{e^y - e^{-y}}{2}$.`,
          String.raw`Multiply both sides by $2e^y$ and collect terms: $e^{2y} - 2xe^y - 1 = 0$, a quadratic equation in $t = e^y$.`,
          String.raw`Applying the quadratic formula gives $e^y = \frac{2x \pm \sqrt{4x^2 + 4}}{2} = x \pm \sqrt{x^2 + 1}$.`,
          String.raw`For every real $x$, $\sqrt{x^2 + 1} > |x| \ge x$, so $x - \sqrt{x^2 + 1} < 0$. Because $e^y > 0$, discard the negative root and take natural logs.`,
        ],
        latex: String.raw`\operatorname{arcsinh} x = \ln\!\left(x + \sqrt{x^2 + 1}\right) \qquad (\forall x \in \mathbb{R})`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: '2) Derivation of arccosh x (for x ≥ 1)',
        body: [
          String.raw`Under the restriction $\cosh: [0, +\infty) \to [1, +\infty)$, $y = \operatorname{arccosh} x \iff x = \frac{e^y + e^{-y}}{2}$ with $y \ge 0$.`,
          String.raw`Multiplying by $2e^y$ yields $e^{2y} - 2xe^y + 1 = 0$, so $e^y = x \pm \sqrt{x^2 - 1}$ for $x \ge 1$.`,
          String.raw`Notice that $(x + \sqrt{x^2 - 1})(x - \sqrt{x^2 - 1}) = 1$, so the larger root is $\ge 1$ while the smaller root lies in $(0, 1]$.`,
          String.raw`Because $y \ge 0 \iff e^y \ge 1$, we select the plus sign.`,
        ],
        latex: String.raw`\operatorname{arccosh} x = \ln\!\left(x + \sqrt{x^2 - 1}\right) \qquad (x \ge 1)`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: '3) Derivation of arctanh x (for |x| < 1)',
        body: [
          String.raw`Write $y = \operatorname{arctanh} x \iff x = \tanh y = \frac{e^y - e^{-y}}{e^y + e^{-y}}$ with $|x| < 1$.`,
          String.raw`Multiply numerator and denominator by $e^y$: $x = \frac{e^{2y} - 1}{e^{2y} + 1}$, then cross-multiply: $x e^{2y} + x = e^{2y} - 1$.`,
          String.raw`Collect the $e^{2y}$ terms: $1 + x = e^{2y}(1 - x) \implies e^{2y} = \frac{1 + x}{1 - x}$.`,
          String.raw`Since $|x| < 1$, the fraction $\frac{1 + x}{1 - x}$ is strictly positive. Take $\ln$ of both sides and divide by $2$.`,
        ],
        latex: String.raw`\operatorname{arctanh} x = \frac{1}{2}\ln\!\left(\frac{1 + x}{1 - x}\right) \qquad (|x| < 1)`,
      },
      {
        type: 'table',
        headers: ['Inverse Function', 'Domain', 'Range', 'Logarithmic Formula'],
        rows: [
          [String.raw`$\operatorname{arcsinh} x$`, String.raw`$\mathbb{R}$`, String.raw`$\mathbb{R}$`, String.raw`$\ln\!\left(x + \sqrt{x^2 + 1}\right)$`],
          [String.raw`$\operatorname{arccosh} x$`, String.raw`$[1, +\infty)$`, String.raw`$[0, +\infty)$`, String.raw`$\ln\!\left(x + \sqrt{x^2 - 1}\right)$`],
          [String.raw`$\operatorname{arctanh} x$`, String.raw`$(-1, 1)$`, String.raw`$\mathbb{R}$`, String.raw`$\frac{1}{2}\ln\!\left(\frac{1 + x}{1 - x}\right)$`],
          [String.raw`$\operatorname{arccoth} x$`, String.raw`$(1, +\infty)$*`, String.raw`$(0, +\infty)$*`, String.raw`$\frac{1}{2}\ln\!\left(\frac{x + 1}{x - 1}\right)$`],
          [String.raw`$\operatorname{arcsech} x$`, String.raw`$(0, 1]$`, String.raw`$[0, +\infty)$`, String.raw`$\ln\!\left(\frac{1 + \sqrt{1 - x^2}}{x}\right)$`],
          [String.raw`$\operatorname{arccsch} x$`, String.raw`$(0, +\infty)$*`, String.raw`$(0, +\infty)$*`, String.raw`$\ln\!\left(\frac{1}{x} + \frac{\sqrt{1 + x^2}}{|x|}\right)$`],
        ],
        caption: String.raw`*Mustafa Balcı (pp. 75–76) restricts $\coth$ and $\operatorname{csch}$ to $(0, +\infty)$; the stated logarithmic formulas remain valid more broadly for $|x| > 1$ ($\operatorname{arccoth}$) and $x \neq 0$ ($\operatorname{arccsch}$).`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Notation Note',
        body: [
          String.raw`English-language calculus texts frequently write $\sinh^{-1} x$ for $\operatorname{arcsinh} x$, while European and Turkish texts often use $\operatorname{argsinh} x$ or $\operatorname{argsh} x$. The prefix "arg" (area) reflects the fact that the parameter $t$ represents an area on the unit hyperbola.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t7-ex1',
        title: 'Finding All Other Hyperbolic Values from One',
        problem: String.raw`Given $\sinh x = -\frac{3}{4}$, find the exact values of the other five hyperbolic functions.`,
        steps: [
          String.raw`1. Use the core identity: $\cosh^2 x - \sinh^2 x = 1 \implies \cosh^2 x = 1 + \left(-\frac{3}{4}\right)^2 = 1 + \frac{9}{16} = \frac{25}{16}$.`,
          String.raw`2. Since $\cosh x = \frac{e^x + e^{-x}}{2} \ge 1 > 0$ for all real $x$, there is no sign ambiguity: $\cosh x = +\frac{5}{4}$.`,
          String.raw`3. $\tanh x = \frac{\sinh x}{\cosh x} = \frac{-3/4}{5/4} = -\frac{3}{5}$.`,
          String.raw`4. $\coth x = \frac{1}{\tanh x} = -\frac{5}{3}$.`,
          String.raw`5. $\operatorname{sech} x = \frac{1}{\cosh x} = \frac{4}{5}$ and $\operatorname{csch} x = \frac{1}{\sinh x} = -\frac{4}{3}$.`,
        ],
        finalAnswer: String.raw`$\cosh x = \frac{5}{4},\; \tanh x = -\frac{3}{5},\; \coth x = -\frac{5}{3},\; \operatorname{sech} x = \frac{4}{5},\; \operatorname{csch} x = -\frac{4}{3}$`,
      },
      {
        id: 'ch1-t7-ex2',
        title: 'Proving Addition and Double-Angle Identities',
        problem: String.raw`Using the exponential definitions, prove $\cosh(x + y) = \cosh x\cosh y + \sinh x\sinh y$ and deduce $\cosh(2x) = 2\cosh^2 x - 1$.`,
        steps: [
          String.raw`1. Expand the first product: $\cosh x\cosh y = \frac{(e^x + e^{-x})(e^y + e^{-y})}{4} = \frac{e^{x+y} + e^{x-y} + e^{-x+y} + e^{-x-y}}{4}$.`,
          String.raw`2. Expand the second product: $\sinh x\sinh y = \frac{(e^x - e^{-x})(e^y - e^{-y})}{4} = \frac{e^{x+y} - e^{x-y} - e^{-x+y} + e^{-x-y}}{4}$.`,
          String.raw`3. Add the two lines; the cross terms $e^{x-y}$ and $e^{-x+y}$ cancel: $\frac{2e^{x+y} + 2e^{-(x+y)}}{4} = \frac{e^{x+y} + e^{-(x+y)}}{2} = \cosh(x + y)$.`,
          String.raw`4. Setting $y = x$ yields $\cosh(2x) = \cosh^2 x + \sinh^2 x$.`,
          String.raw`5. Substituting $\sinh^2 x = \cosh^2 x - 1$ gives $\cosh(2x) = 2\cosh^2 x - 1$.`,
        ],
        finalAnswer: String.raw`$\cosh(x+y) = \cosh x\cosh y + \sinh x\sinh y, \quad \cosh(2x) = 2\cosh^2 x - 1$`,
      },
      {
        id: 'ch1-t7-ex3',
        title: 'Simplifying Powers and Solving a Hyperbolic Equation',
        problem: String.raw`Rewrite $(\cosh x + \sinh x)^4$ as an exponential expression, and solve $2\cosh x - \sinh x = 2$.`,
        steps: [
          String.raw`1. Because $\cosh x + \sinh x = \frac{e^x + e^{-x}}{2} + \frac{e^x - e^{-x}}{2} = e^x$, we immediately obtain $(\cosh x + \sinh x)^4 = (e^x)^4 = e^{4x}$.`,
          String.raw`2. Substitute the definitions into the equation: $2\cdot\frac{e^x + e^{-x}}{2} - \frac{e^x - e^{-x}}{2} = 2 \implies \frac{e^x + 3e^{-x}}{2} = 2$.`,
          String.raw`3. Multiply through by $2e^x$: $e^{2x} - 4e^x + 3 = 0$.`,
          String.raw`4. Factor: $(e^x - 1)(e^x - 3) = 0 \implies e^x = 1$ or $e^x = 3$.`,
          String.raw`5. Since both roots are positive, $x = 0$ or $x = \ln 3$.`,
        ],
        finalAnswer: String.raw`$e^{4x} \quad \text{and} \quad x \in \{0, \ln 3\}$`,
      },
      {
        id: 'ch1-t7-ex4',
        title: 'Deriving arccoth and Combining Inverse Hyperbolic Values',
        problem: String.raw`Derive $\operatorname{arccoth} x = \frac{1}{2}\ln\!\left(\frac{x + 1}{x - 1}\right)$ for $x > 1$, and write $\operatorname{arcsinh}(1) + \operatorname{arccosh}(2)$ as a single logarithm.`,
        steps: [
          String.raw`1. Let $y = \operatorname{arccoth} x \iff x = \coth y = \frac{e^y + e^{-y}}{e^y - e^{-y}} = \frac{e^{2y} + 1}{e^{2y} - 1}$.`,
          String.raw`2. Cross-multiply: $xe^{2y} - x = e^{2y} + 1 \implies e^{2y}(x - 1) = x + 1 \implies e^{2y} = \frac{x + 1}{x - 1}$.`,
          String.raw`3. For $x > 1$, both numerator and denominator are positive; take natural logs and divide by $2$ to obtain $y = \frac{1}{2}\ln\!\left(\frac{x + 1}{x - 1}\right)$.`,
          String.raw`4. Evaluate: $\operatorname{arcsinh}(1) = \ln(1 + \sqrt{1^2 + 1}) = \ln(1 + \sqrt{2})$ and $\operatorname{arccosh}(2) = \ln(2 + \sqrt{2^2 - 1}) = \ln(2 + \sqrt{3})$.`,
          String.raw`5. Combine with the product rule: $\operatorname{arcsinh}(1) + \operatorname{arccosh}(2) = \ln\!\left[(1 + \sqrt{2})(2 + \sqrt{3})\right]$.`,
        ],
        finalAnswer: String.raw`$\ln\!\left[(1 + \sqrt{2})(2 + \sqrt{3})\right]$`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t7-try1',
        difficulty: 'Temel',
        prompt: String.raw`Evaluate $\cosh(\ln 3)$ and $\tanh(\ln 2)$ as exact rational numbers.`,
        hint: String.raw`Substitute $e^{\ln 3} = 3$ and $e^{-\ln 3} = \frac{1}{3}$ directly into the definitions.`,
        answer: String.raw`$\frac{5}{3} \quad \text{and} \quad \frac{3}{5}$`,
        steps: [
          String.raw`$\cosh(\ln 3) = \frac{e^{\ln 3} + e^{-\ln 3}}{2} = \frac{3 + \frac{1}{3}}{2} = \frac{\frac{10}{3}}{2} = \frac{5}{3}$.`,
          String.raw`$\tanh(\ln 2) = \frac{e^{\ln 2} - e^{-\ln 2}}{e^{\ln 2} + e^{-\ln 2}} = \frac{2 - \frac{1}{2}}{2 + \frac{1}{2}} = \frac{\frac{3}{2}}{\frac{5}{2}} = \frac{3}{5}$.`,
        ],
      },
      {
        id: 'ch1-t7-try2',
        difficulty: 'Orta',
        prompt: String.raw`Simplify $\ln(\cosh x + \sinh x) + \ln(\cosh x - \sinh x)$ and $(\cosh x - \sinh x)^3$.`,
        hint: String.raw`Recall that $\cosh x + \sinh x = e^x$ and $\cosh x - \sinh x = e^{-x}$.`,
        answer: String.raw`$0 \quad \text{and} \quad e^{-3x}$`,
        steps: [
          String.raw`First expression: $\ln(e^x) + \ln(e^{-x}) = x + (-x) = 0$ (equivalently $\ln(\cosh^2 x - \sinh^2 x) = \ln 1 = 0$).`,
          String.raw`Second expression: $(\cosh x - \sinh x)^3 = (e^{-x})^3 = e^{-3x}$.`,
        ],
      },
      {
        id: 'ch1-t7-try3',
        difficulty: 'Orta',
        prompt: String.raw`Using the exponential definitions, prove that $\sinh(x - y) = \sinh x\cosh y - \cosh x\sinh y$.`,
        hint: String.raw`Expand both products on the right-hand side into $e^{\pm x \pm y}$ terms and subtract.`,
        answer: String.raw`$\sinh(x - y) = \frac{e^{x-y} - e^{-(x-y)}}{2}$`,
        steps: [
          String.raw`$\sinh x\cosh y = \frac{(e^x - e^{-x})(e^y + e^{-y})}{4} = \frac{e^{x+y} + e^{x-y} - e^{-x+y} - e^{-x-y}}{4}$.`,
          String.raw`$\cosh x\sinh y = \frac{(e^x + e^{-x})(e^y - e^{-y})}{4} = \frac{e^{x+y} - e^{x-y} + e^{-x+y} - e^{-x-y}}{4}$.`,
          String.raw`Subtracting cancels $e^{x+y}$ and $e^{-x-y}$: $\frac{2e^{x-y} - 2e^{-(x-y)}}{4} = \frac{e^{x-y} - e^{-(x-y)}}{2} = \sinh(x - y)$.`,
        ],
      },
      {
        id: 'ch1-t7-try4',
        difficulty: 'İleri',
        prompt: String.raw`If $-\frac{\pi}{2} < \theta < \frac{\pi}{2}$ and $\sinh x = \tan\theta$, show that $\cosh x = \sec\theta$, $\tanh x = \sin\theta$, and $\operatorname{sech} x = \cos\theta$.`,
        hint: String.raw`Start with $\cosh^2 x = 1 + \sinh^2 x$ and note that $\cos\theta > 0$ on $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.`,
        answer: String.raw`$\cosh x = \sec\theta,\; \tanh x = \sin\theta,\; \operatorname{sech} x = \cos\theta$`,
        steps: [
          String.raw`$\cosh^2 x = 1 + \sinh^2 x = 1 + \tan^2\theta = \sec^2\theta$.`,
          String.raw`Since $\cosh x > 0$ and $\cos\theta > 0 \implies \sec\theta > 0$ on $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, taking the positive square root yields $\cosh x = \sec\theta$.`,
          String.raw`$\tanh x = \frac{\sinh x}{\cosh x} = \frac{\tan\theta}{\sec\theta} = \frac{\sin\theta / \cos\theta}{1 / \cos\theta} = \sin\theta$.`,
          String.raw`$\operatorname{sech} x = \frac{1}{\cosh x} = \frac{1}{\sec\theta} = \cos\theta$.`,
        ],
      },
    ],
  },
];
