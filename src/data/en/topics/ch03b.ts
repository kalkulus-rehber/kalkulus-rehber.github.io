import type { TopicContent } from '../../../types/curriculum';

export const CH03B_TOPICS_EN: TopicContent[] = [
  // =========================================================================
  // 3.6 Derivative of Logarithmic Functions
  // =========================================================================
  {
    id: 'ch3-t6',
    chapterId: 'ch3',
    number: '3.6',
    title: 'Derivative of Logarithmic Functions',
    shortSummary: String.raw`Proof of $(\ln x)' = 1/x$, base-$a$ logarithms, and $\ln|u(x)|$ differentiation.`,
    pdfPages: 'Book pp. 133, 136',
    blocks: [
      {
        type: 'heading',
        text: 'Intuition: Why Does the Logarithm Flatten Out?',
      },
      {
        type: 'paragraph',
        text: String.raw`The natural logarithm $y = \ln x$ increases for all $x > 0$, yet its graph grows flatter as $x$ gets larger. Doubling $x$ from $1$ to $2$ raises $\ln x$ by $\ln 2 \approx 0.693$, whereas stepping from $100$ to $101$ raises it by only about $0.01 = \frac{1}{100}$. That suggests its slope is inversely proportional to $x$, with the remarkably clean form $\frac{1}{x}$.`,
      },
      {
        type: 'heading',
        text: 'Derivation from the Limit Definition',
      },
      {
        type: 'paragraph',
        text: String.raw`Let us derive $(\log_a x)'$ ($a > 0$, $a \neq 1$, $x > 0$) directly from the limit definition of the derivative. We first combine the difference of two logarithms into a single logarithm:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(\log_a x)' &= \lim_{h \to 0} \frac{\log_a(x + h) - \log_a x}{h} \\
&= \lim_{h \to 0} \frac{\log_a\!\left(\dfrac{x + h}{x}\right)}{h} = \lim_{h \to 0} \frac{1}{h} \log_a\!\left(1 + \frac{h}{x}\right)
\end{aligned}`,
        caption: 'Combining the difference quotient with the quotient law of logarithms',
      },
      {
        type: 'paragraph',
        text: String.raw`Now substitute $t = \frac{h}{x}$. For any fixed $x > 0$, as $h \to 0$ we have $t \to 0$ and $h = xt$. Move the factor $\frac{1}{t}$ into the exponent and apply the fundamental limit $e = \lim_{t \to 0}(1 + t)^{1/t}$ (Section 2.1):`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(\log_a x)' &= \lim_{t \to 0} \frac{1}{xt} \log_a(1 + t) \\
&= \frac{1}{x} \lim_{t \to 0} \log_a\!\left[(1 + t)^{1/t}\right] \\
&= \frac{1}{x} \log_a\!\left(\lim_{t \to 0} (1 + t)^{1/t}\right) = \frac{1}{x} \log_a e
\end{aligned}`,
        caption: String.raw`Continuity of $\log_a$ lets the limit pass inside the logarithm`,
      },
      {
        type: 'paragraph',
        text: String.raw`Setting $a = e$ gives $\log_e e = \ln e = 1$, which immediately proves $(\ln x)' = \frac{1}{x}$. Writing $r = \frac{1}{t}$ yields the same result via $\lim_{r \to \pm\infty}\left(1 + \frac{1}{r}\right)^r = e$. Using $\log_a e = \frac{\ln e}{\ln a} = \frac{1}{\ln a}$, we can express the base-$a$ derivative in two equivalent ways.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Derivatives of Logarithmic Functions',
        body: [
          String.raw`For $x > 0$, $a > 0$, $a \neq 1$, and any differentiable function $u(x) > 0$, the basic formulas and chain rule versions are:`,
        ],
        latex: String.raw`\begin{aligned}
(\ln x)' &= \frac{1}{x}, & [\ln u(x)]' &= \frac{u'(x)}{u(x)} \\
(\log_a x)' &= \frac{1}{x \ln a} = \frac{1}{x} \log_a e, & [\log_a u(x)]' &= \frac{u'(x)}{u(x) \ln a} = \frac{u'(x)}{u(x)} \log_a e
\end{aligned}`,
      },
      {
        type: 'heading',
        text: 'Quick Derivation via Change of Base',
      },
      {
        type: 'paragraph',
        text: String.raw`Once $(\ln x)' = \frac{1}{x}$ is established, there is no need to run a new limit for any other base. By the change-of-base formula, $\log_a x = \frac{\ln x}{\ln a}$, and the constant $\frac{1}{\ln a}$ pulls straight outside the derivative:`,
      },
      {
        type: 'formula',
        latex: String.raw`(\log_a x)' = \left(\frac{\ln x}{\ln a}\right)' = \frac{1}{\ln a} \cdot (\ln x)' = \frac{1}{x \ln a}`,
      },
      {
        type: 'heading',
        text: String.raw`What About $x < 0$? The $(\ln |x|)'$ Rule`,
      },
      {
        type: 'paragraph',
        text: String.raw`While $\ln x$ is defined only for $x > 0$, the function $\ln |x|$ is defined for every nonzero real number. Checking both signs separately:`,
      },
      {
        type: 'list',
        items: [
          String.raw`If $x > 0$, then $|x| = x$, so $(\ln |x|)' = (\ln x)' = \dfrac{1}{x}$.`,
          String.raw`If $x < 0$, then $|x| = -x > 0$, and the chain rule gives $(\ln(-x))' = \dfrac{(-x)'}{-x} = \dfrac{-1}{-x} = \dfrac{1}{x}$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Derivative of the Logarithm of an Absolute Value',
        body: [
          String.raw`The two minus signs cancel for negative $x$, so the derivative is $\frac{1}{x}$ on both sides of zero. This identity is the exact reason integration gives $\int \frac{1}{x}\,dx = \ln|x| + C$.`,
        ],
        latex: String.raw`\begin{aligned}
(\ln |x|)' &= \frac{1}{x} && (x \neq 0) \\
[\ln |u(x)|]' &= \frac{u'(x)}{u(x)} && (u(x) \neq 0)
\end{aligned}`,
      },
      {
        type: 'heading',
        text: 'The Expand-First Trick',
      },
      {
        type: 'paragraph',
        text: String.raw`Whenever a logarithm encloses a product, quotient, power, or radical, differentiating straight away drags you through messy quotient rules. Expand the expression first with $\ln(AB) = \ln A + \ln B$, $\ln(A/B) = \ln A - \ln B$, and $\ln(A^r) = r\ln A$; differentiating the expanded sum is much faster and far less error-prone.`,
      },
      {
        type: 'table',
        caption: 'Summary of logarithmic differentiation rules',
        headers: ['Function', 'Derivative', 'Domain Condition'],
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
        title: 'Common Trap: Constant Multiples Inside $\ln$',
        body: [
          String.raw`The derivative of $\ln(3x)$ is NOT $\frac{1}{3x}$. By the chain rule it is $\frac{3}{3x} = \frac{1}{x}$. Expanding first confirms this instantly: $\ln(3x) = \ln 3 + \ln x$, and $(\ln 3)' = 0$ leaves only $\frac{1}{x}$.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t6-ex1',
        title: 'Composite Base-$a$ Logarithm',
        problem: String.raw`Find the derivative of $f(x) = \log_3(5x^2 + 1)$.`,
        steps: [
          String.raw`Since $5x^2 + 1 > 0$ for all $x \in \mathbb{R}$, the function is defined everywhere.`,
          String.raw`Let $u(x) = 5x^2 + 1$; then the inner derivative is $u'(x) = 10x$.`,
          String.raw`Apply the chain rule formula $[\log_a u(x)]' = \dfrac{u'(x)}{u(x)} \log_a e = \dfrac{u'(x)}{u(x)\ln a}$.`,
          String.raw`Substituting gives $f'(x) = \dfrac{10x}{5x^2 + 1} \log_3 e = \dfrac{10x}{(5x^2 + 1)\ln 3}$.`,
        ],
        finalAnswer: String.raw`$f'(x) = \dfrac{10x}{(5x^2 + 1)\ln 3} = \dfrac{10x}{5x^2 + 1}\log_3 e$`,
      },
      {
        id: 'ch3-t6-ex2',
        title: 'Expand First, Differentiate Second',
        problem: String.raw`Compute the derivative of $y = \ln\!\sqrt{\dfrac{4 - x^2}{9 + x^2}}$ for $|x| < 2$.`,
        steps: [
          String.raw`Rewrite the square root as the power $\frac{1}{2}$: $y = \ln\!\left(\dfrac{4 - x^2}{9 + x^2}\right)^{1/2} = \dfrac{1}{2}\ln\!\left(\dfrac{4 - x^2}{9 + x^2}\right)$.`,
          String.raw`Split the quotient into a difference: $y = \dfrac{1}{2}\bigl[\ln(4 - x^2) - \ln(9 + x^2)\bigr]$.`,
          String.raw`Differentiate each term using the chain rule: $y' = \dfrac{1}{2}\left(\dfrac{-2x}{4 - x^2} - \dfrac{2x}{9 + x^2}\right)$.`,
          String.raw`Cancel the factor of $2$: $y' = \dfrac{-x}{4 - x^2} - \dfrac{x}{9 + x^2}$.`,
          String.raw`Combine over a common denominator to simplify: $y' = \dfrac{-x(9 + x^2) - x(4 - x^2)}{(4 - x^2)(9 + x^2)} = \dfrac{-9x - x^3 - 4x + x^3}{(4 - x^2)(9 + x^2)} = \dfrac{-13x}{(4 - x^2)(9 + x^2)}$.`,
        ],
        finalAnswer: String.raw`$y' = -\dfrac{13x}{(4 - x^2)(9 + x^2)}$`,
      },
      {
        id: 'ch3-t6-ex3',
        title: 'Radical Inside a Logarithm',
        problem: String.raw`Find and simplify the derivative of $f(x) = \ln\!\left(x + \sqrt{x^2 + 1}\right)$.`,
        steps: [
          String.raw`Because $\sqrt{x^2 + 1} > |x|$ for all $x \in \mathbb{R}$, we always have $x + \sqrt{x^2 + 1} > 0$.`,
          String.raw`Differentiate the inner expression $u(x) = x + \sqrt{x^2 + 1}$: $u'(x) = 1 + \dfrac{2x}{2\sqrt{x^2 + 1}} = 1 + \dfrac{x}{\sqrt{x^2 + 1}}$.`,
          String.raw`Put over a common denominator: $u'(x) = \dfrac{\sqrt{x^2 + 1} + x}{\sqrt{x^2 + 1}}$.`,
          String.raw`Substitute into $f'(x) = \dfrac{u'(x)}{u(x)}$: $f'(x) = \dfrac{\dfrac{x + \sqrt{x^2 + 1}}{\sqrt{x^2 + 1}}}{x + \sqrt{x^2 + 1}}$.`,
          String.raw`Cancel the positive factor $x + \sqrt{x^2 + 1}$ to obtain $f'(x) = \dfrac{1}{\sqrt{x^2 + 1}}$. (In Section 3.10 we will recognize this function as $\operatorname{arcsinh} x$.)`,
        ],
        finalAnswer: String.raw`$f'(x) = \dfrac{1}{\sqrt{x^2 + 1}}$`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t6-q1',
        difficulty: 'Temel',
        prompt: String.raw`Find the derivative of $y = \ln(\sin^2 x)$ ($\sin x \neq 0$).`,
        hint: String.raw`Pull the exponent out as $y = 2\ln|\sin x|$ before differentiating.`,
        answer: String.raw`$y' = 2\cot x$`,
        steps: [
          String.raw`Using the power law of logarithms (with absolute value to preserve the domain), write $y = 2\ln|\sin x|$.`,
          String.raw`Apply the absolute-value log rule and chain rule: $y' = 2 \cdot \dfrac{(\sin x)'}{\sin x} = 2\dfrac{\cos x}{\sin x} = 2\cot x$.`,
        ],
      },
      {
        id: 'ch3-t6-q2',
        difficulty: 'Temel',
        prompt: String.raw`Expand using logarithm laws first, then differentiate $y = \ln\!\bigl[(2x + 1)^3 (x^2 - 4)^4\bigr]$.`,
        hint: String.raw`Turn the product into a sum and move the exponents in front.`,
        answer: String.raw`$y' = \dfrac{6}{2x + 1} + \dfrac{8x}{x^2 - 4}$`,
        steps: [
          String.raw`Where $(2x + 1)^3(x^2 - 4)^4 > 0$, expand as $y = 3\ln|2x + 1| + 4\ln|x^2 - 4|$.`,
          String.raw`Differentiate term by term: $y' = 3 \cdot \dfrac{2}{2x + 1} + 4 \cdot \dfrac{2x}{x^2 - 4}$.`,
          String.raw`Simplify to get $y' = \dfrac{6}{2x + 1} + \dfrac{8x}{x^2 - 4}$.`,
        ],
      },
      {
        id: 'ch3-t6-q3',
        difficulty: 'Orta',
        prompt: String.raw`Find the derivative of $y = \ln(\ln x)$ for $x > 1$.`,
        hint: String.raw`Apply the chain rule with outer function $\ln u$ and inner function $u = \ln x$.`,
        answer: String.raw`$y' = \dfrac{1}{x \ln x}$`,
        steps: [
          String.raw`The inner logarithm must be positive, so $x > 1$.`,
          String.raw`With $u(x) = \ln x$, we have $u'(x) = \dfrac{1}{x}$.`,
          String.raw`By the chain rule, $y' = \dfrac{u'(x)}{u(x)} = \dfrac{1/x}{\ln x} = \dfrac{1}{x\ln x}$.`,
        ],
      },
      {
        id: 'ch3-t6-q4',
        difficulty: 'İleri',
        prompt: String.raw`Compute the derivative of $y = \log_2 x \cdot \log_3 x$ ($x > 0$).`,
        hint: String.raw`Either apply the product rule directly or rewrite both factors using $\ln x$.`,
        answer: String.raw`$y' = \dfrac{2\ln x}{x \ln 2 \ln 3} = \dfrac{1}{x}\bigl(\log_2 e \log_3 x + \log_3 e \log_2 x\bigr)$`,
        steps: [
          String.raw`Using change of base, rewrite as $y = \dfrac{\ln x}{\ln 2} \cdot \dfrac{\ln x}{\ln 3} = \dfrac{(\ln x)^2}{\ln 2 \ln 3}$.`,
          String.raw`Since $\ln 2 \ln 3$ is constant, the chain rule gives $y' = \dfrac{2\ln x \cdot (1/x)}{\ln 2 \ln 3} = \dfrac{2\ln x}{x \ln 2 \ln 3}$.`,
          String.raw`Equivalently, $\dfrac{2\ln x}{x\ln 2\ln 3} = \dfrac{1}{x}\left(\dfrac{1}{\ln 2}\dfrac{\ln x}{\ln 3} + \dfrac{1}{\ln 3}\dfrac{\ln x}{\ln 2}\right) = \dfrac{1}{x}\bigl(\log_2 e \log_3 x + \log_3 e \log_2 x\bigr)$.`,
        ],
      },
    ],
  },

  // =========================================================================
  // 3.7 Derivative of Exponential Functions
  // =========================================================================
  {
    id: 'ch3-t7',
    chapterId: 'ch3',
    number: '3.7',
    title: 'Derivative of Exponential Functions',
    shortSummary: String.raw`Derivation of $(a^x)' = a^x \ln a$ and why $e^x$ is its own derivative.`,
    pdfPages: 'Book pp. 134, 136',
    blocks: [
      {
        type: 'heading',
        text: 'Intuition: Growth Proportional to Current Size',
      },
      {
        type: 'paragraph',
        text: String.raw`Exponential curves ($y = 2^x$, $y = e^x$, $y = 10^x$) steepen as they rise: in population growth, compound interest, or radioactive decay, the instantaneous rate of change is proportional to the current amount. Mathematically, we expect $(a^x)' = k \cdot a^x$ for some constant $k$ depending only on the base $a$. Let us prove that $k = \ln a$ in two independent ways.`,
      },
      {
        type: 'heading',
        text: 'Method 1: Inverse Function Rule',
      },
      {
        type: 'paragraph',
        text: String.raw`For $a > 0$ and $a \neq 1$, $y = f(x) = a^x$ is a bijection from $\mathbb{R}$ to $\mathbb{R}^+$ with inverse $x = f^{-1}(y) = \log_a y$. Applying the inverse function rule from Section 3.3:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(a^x)' &= \frac{1}{(\log_a y)'} = \frac{1}{\dfrac{1}{y \ln a}} = y \ln a
\end{aligned}`,
        caption: String.raw`Substituting $(\log_a y)' = \dfrac{1}{y \ln a} = \dfrac{1}{y}\log_a e$ into the inverse rule`,
      },
      {
        type: 'paragraph',
        text: String.raw`Replacing $y$ by $a^x$ gives $(a^x)' = a^x \ln a$. (Using $\dfrac{1}{\log_a e} = \log_e a = \ln a$ yields the exact same result.)`,
      },
      {
        type: 'heading',
        text: 'Method 2: Taking $\ln$ Directly',
      },
      {
        type: 'paragraph',
        text: String.raw`Since $y = a^x > 0$ for all $x \in \mathbb{R}$, we can take the natural logarithm of both sides and differentiate implicitly with respect to $x$:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
y = a^x &\implies \ln y = x \ln a \\
&\implies \frac{y'}{y} = \ln a \\
&\implies y' = y \ln a = a^x \ln a
\end{aligned}`,
        caption: String.raw`By the chain rule, $(\ln y)' = \dfrac{y'}{y}$`,
      },
      {
        type: 'paragraph',
        text: String.raw`A third quick check uses $a^x = e^{x\ln a}$: once we know $(e^x)' = e^x$, the chain rule immediately gives $(e^{x\ln a})' = e^{x\ln a}\ln a = a^x \ln a$.`,
      },
      {
        type: 'heading',
        text: String.raw`Why Is $e$ the Unique Self-Differentiating Base?`,
      },
      {
        type: 'paragraph',
        text: String.raw`Setting $x = 0$ in $(a^x)' = a^x \ln a$ shows that the curve $y = a^x$ crosses the $y$-axis at $(0, 1)$ with slope exactly $\ln a$. Thus $y = 2^x$ passes through $(0, 1)$ with slope $\ln 2 \approx 0.693$, while $y = 3^x$ has slope $\ln 3 \approx 1.099$. The unique base that sets this proportionality constant equal to $1$ satisfies $\ln a = 1$, namely $a = e \approx 2.71828$. That is why $y = e^x$ is the only exponential function equal to its own derivative.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Derivatives of Exponential Functions',
        body: [
          String.raw`For $a > 0$, $a \neq 1$, and any differentiable function $u(x)$:`,
        ],
        latex: String.raw`\begin{aligned}
(a^x)' &= a^x \ln a, & [a^{u(x)}]' &= a^{u(x)} u'(x) \ln a \\
(e^x)' &= e^x, & [e^{u(x)}]' &= e^{u(x)} u'(x)
\end{aligned}`,
      },
      {
        type: 'table',
        caption: 'Summary of exponential differentiation rules',
        headers: ['Function', 'Derivative', 'Note'],
        rows: [
          [String.raw`$e^x$`, String.raw`$e^x$`, String.raw`No extra factor since $\ln e = 1$`],
          [String.raw`$e^{u(x)}$`, String.raw`$e^{u(x)} u'(x)$`, 'Multiply by derivative of the exponent'],
          [String.raw`$a^x$`, String.raw`$a^x \ln a$`, String.raw`$a > 0,\; a \neq 1$`],
          [String.raw`$a^{u(x)}$`, String.raw`$a^{u(x)} u'(x) \ln a$`, String.raw`Includes both $u'(x)$ and $\ln a$`],
          [String.raw`$a^k$ ($k$ constant)`, String.raw`$0$`, 'Constant function when no $x$ appears'],
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Do Not Confuse with the Power Rule',
        body: [
          String.raw`In an exponential function the variable lives in the exponent, not the base. Therefore $(e^x)' \neq x e^{x-1}$ and $(2^x)' \neq x \cdot 2^{x-1}$. Also remember that $e^2$ and $2^\pi$ contain no variable $x$ at all, so their derivatives are $0$.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t7-ex1',
        title: 'Chain Rule with the Natural Exponential',
        problem: String.raw`Find the derivative of $y = e^{3x^2 + 6x}$.`,
        steps: [
          String.raw`Set $u(x) = 3x^2 + 6x$, so $y = e^{u(x)}$.`,
          String.raw`Compute the inner derivative: $u'(x) = 6x + 6$.`,
          String.raw`Apply the chain rule $[e^{u(x)}]' = e^{u(x)} u'(x)$.`,
          String.raw`Substitute back: $y' = (6x + 6)e^{3x^2 + 6x} = 6(x + 1)e^{3x^2 + 6x}$.`,
        ],
        finalAnswer: String.raw`$y' = 6(x + 1)e^{3x^2 + 6x}$`,
      },
      {
        id: 'ch3-t7-ex2',
        title: 'Evaluating a General-Base Exponential Derivative',
        problem: String.raw`Given $f(x) = 2^{\cos(5x)}$, compute $f'(0)$.`,
        steps: [
          String.raw`Here the base is $a = 2$ and the exponent is $u(x) = \cos(5x)$.`,
          String.raw`By the chain rule, $u'(x) = -\sin(5x) \cdot 5 = -5\sin(5x)$.`,
          String.raw`Apply $[a^{u(x)}]' = a^{u(x)} u'(x) \ln a$: $f'(x) = 2^{\cos(5x)} \cdot (-5\sin(5x)) \cdot \ln 2$.`,
          String.raw`Plug in $x = 0$. Since $\sin 0 = 0$ and $\cos 0 = 1$, we get $f'(0) = -5 \cdot 2^1 \cdot 0 \cdot \ln 2 = 0$.`,
        ],
        finalAnswer: String.raw`$f'(0) = 0$`,
      },
      {
        id: 'ch3-t7-ex3',
        title: 'Quotient Rule with Exponentials',
        problem: String.raw`Find and simplify the derivative of $y = \dfrac{2^x}{1 + 2^x}$.`,
        steps: [
          String.raw`Apply the quotient rule: $y' = \dfrac{(2^x)'(1 + 2^x) - 2^x(1 + 2^x)'}{(1 + 2^x)^2}$.`,
          String.raw`Substitute $(2^x)' = 2^x \ln 2$ and $(1 + 2^x)' = 2^x \ln 2$.`,
          String.raw`Factor the numerator: $2^x \ln 2 \cdot (1 + 2^x) - 2^x \cdot 2^x \ln 2 = 2^x \ln 2 \cdot \bigl[(1 + 2^x) - 2^x\bigr] = 2^x \ln 2$.`,
          String.raw`Thus $y' = \dfrac{2^x \ln 2}{(1 + 2^x)^2}$. (This has the exact shape of the logistic curve derivative.)`,
        ],
        finalAnswer: String.raw`$y' = \dfrac{2^x \ln 2}{(1 + 2^x)^2}$`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t7-q1',
        difficulty: 'Temel',
        prompt: String.raw`Find the derivative of $y = 3^{5x - 2}$.`,
        hint: String.raw`Use $[a^{u(x)}]' = a^{u(x)} u'(x) \ln a$ with $a = 3$ and $u(x) = 5x - 2$.`,
        answer: String.raw`$y' = 5 \cdot 3^{5x - 2} \ln 3$`,
        steps: [
          String.raw`The inner exponent is $u(x) = 5x - 2$, so $u'(x) = 5$.`,
          String.raw`Applying the exponential rule gives $y' = 3^{5x - 2} \cdot 5 \cdot \ln 3 = 5 \cdot 3^{5x - 2} \ln 3$.`,
        ],
      },
      {
        id: 'ch3-t7-q2',
        difficulty: 'Temel',
        prompt: String.raw`Find and simplify the derivative of $y = (x + 1)e^{-x}$.`,
        hint: String.raw`Use the product rule along with $(e^{-x})' = -e^{-x}$.`,
        answer: String.raw`$y' = -x e^{-x}$`,
        steps: [
          String.raw`By the product rule: $y' = (x + 1)' e^{-x} + (x + 1)(e^{-x})'$.`,
          String.raw`Substitute the derivatives: $y' = 1 \cdot e^{-x} + (x + 1)(-e^{-x})$.`,
          String.raw`Factor out $e^{-x}$: $y' = e^{-x}\bigl(1 - x - 1\bigr) = -x e^{-x}$.`,
        ],
      },
      {
        id: 'ch3-t7-q3',
        difficulty: 'Orta',
        prompt: String.raw`Compute the derivative of $y = 2^{1/x}$ for $x \neq 0$.`,
        hint: String.raw`Write $u(x) = x^{-1}$, so $u'(x) = -\dfrac{1}{x^2}$.`,
        answer: String.raw`$y' = -\dfrac{2^{1/x}\ln 2}{x^2}$`,
        steps: [
          String.raw`For $u(x) = \dfrac{1}{x} = x^{-1}$, we have $u'(x) = -\dfrac{1}{x^2}$.`,
          String.raw`By the chain rule, $y' = 2^{1/x} \cdot \left(-\dfrac{1}{x^2}\right) \cdot \ln 2 = -\dfrac{2^{1/x}\ln 2}{x^2}$.`,
        ],
      },
      {
        id: 'ch3-t7-q4',
        difficulty: 'İleri',
        prompt: String.raw`For $a > 0$, $a \neq 1$, and $b \in \mathbb{R}$, find the derivative of $y = a^x \sin(bx)$.`,
        hint: String.raw`Apply the product rule, then factor out $a^x$.`,
        answer: String.raw`$y' = a^x\bigl(\ln a \sin(bx) + b\cos(bx)\bigr)$`,
        steps: [
          String.raw`By the product rule: $y' = (a^x)' \sin(bx) + a^x [\sin(bx)]'$.`,
          String.raw`Substitute $(a^x)' = a^x \ln a$ and $[\sin(bx)]' = b\cos(bx)$.`,
          String.raw`Factoring out $a^x$ gives $y' = a^x\bigl(\ln a \sin(bx) + b\cos(bx)\bigr)$.`,
        ],
      },
    ],
  },

  // =========================================================================
  // 3.8 Logarithmic Differentiation
  // =========================================================================
  {
    id: 'ch3-t8',
    chapterId: 'ch3',
    number: '3.8',
    title: 'Logarithmic Differentiation',
    shortSummary: String.raw`Differentiating $u(x)^{v(x)}$ powers and complex products/radicals using natural logarithms.`,
    pdfPages: 'Book pp. 135–136',
    blocks: [
      {
        type: 'heading',
        text: 'Three Similar Forms, Three Different Rules',
      },
      {
        type: 'paragraph',
        text: String.raw`One of the most common exam mistakes is applying a rule without first checking whether the variable sits in the base, the exponent, or both. Compare all four cases side by side:`,
      },
      {
        type: 'table',
        caption: 'Comparison of constant, power, exponential, and variable-base/variable-exponent forms',
        headers: ['Form', 'Example', 'Where Is $x$?', 'Derivative Formula'],
        rows: [
          [String.raw`Constant $c^k$`, String.raw`$e^2,\; \pi^3$`, 'Nowhere', String.raw`$0$`],
          [String.raw`Power $x^c$`, String.raw`$x^5,\; x^{\pi}$`, 'Base only', String.raw`$c x^{c-1}$ (power rule)`],
          [String.raw`Exponential $c^x$ ($c>0$)`, String.raw`$2^x,\; e^x$`, 'Exponent only', String.raw`$c^x \ln c$ (exponential rule)`],
          [String.raw`Both variable $u(x)^{v(x)}$`, String.raw`$x^x,\; (\cos x)^{\sin x}$`, 'Base AND exponent', String.raw`$u^v\!\left[v'\ln u + v\dfrac{u'}{u}\right]$`],
        ],
      },
      {
        type: 'heading',
        text: String.raw`Why Neither $v u^{v-1}$ Nor $u^v \ln u$ Works Alone`,
      },
      {
        type: 'paragraph',
        text: String.raw`Consider the classic function $y = x^x$ ($x > 0$):`,
      },
      {
        type: 'list',
        items: [
          String.raw`If you pretend the exponent is constant and apply the power rule, you get $x \cdot x^{x-1} = x^x$. That completely ignores the change caused by the varying exponent.`,
          String.raw`If you pretend the base is constant and apply the exponential rule, you get $x^x \ln x$. That completely ignores the change caused by the varying base.`,
          String.raw`The true derivative is the sum of BOTH contributions: $(x^x)' = x^x \ln x + x^x = x^x(\ln x + 1)$.`,
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`Logarithmic differentiation captures both effects automatically without dropping either term: taking $\ln$ brings the exponent down as a product, and the product rule produces both terms cleanly.`,
      },
      {
        type: 'heading',
        text: 'Deriving the General Formula',
      },
      {
        type: 'paragraph',
        text: String.raw`Suppose $u(x) > 0$ and both $u$ and $v$ are differentiable. Taking the natural logarithm of both sides of $y = [u(x)]^{v(x)}$ yields:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\ln y &= v(x) \ln u(x) \\
\frac{y'}{y} &= v'(x) \ln u(x) + v(x) \frac{u'(x)}{u(x)} \\
y' &= [u(x)]^{v(x)} \left[ v'(x) \ln u(x) + v(x) \frac{u'(x)}{u(x)} \right]
\end{aligned}`,
        caption: String.raw`General $u(x)^{v(x)}$ derivative derived via logarithmic differentiation`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: String.raw`Equivalent Shortcut: $e^{v(x)\ln u(x)}$`,
        body: [
          String.raw`Instead of memorizing a separate formula, you can always write $u(x)^{v(x)} = e^{v(x)\ln u(x)}$ and apply the chain rule. It gives the exact same expression:`,
        ],
        latex: String.raw`\left(e^{v \ln u}\right)' = e^{v \ln u}\left(v' \ln u + v\frac{u'}{u}\right) = u^v\left(v' \ln u + v\frac{u'}{u}\right)`,
      },
      {
        type: 'heading',
        text: 'Step-by-Step Logarithmic Differentiation Recipe',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`For $u(x)^{v(x)}$, work where $u(x) > 0$. For multi-factor rational or radical expressions that can change sign, use $\ln |y|$.`,
          String.raw`Take the natural logarithm ($\ln$) of both sides of the equation.`,
          String.raw`Use logarithm laws to bring exponents down and split products/quotients into sums and differences.`,
          String.raw`Differentiate both sides with respect to $x$; by the chain rule, the left-hand side always becomes $\dfrac{y'}{y}$.`,
          String.raw`Multiply both sides by $y$ and substitute the original formula for $y$.`,
        ],
      },
      {
        type: 'heading',
        text: 'Second Superpower: Multi-Factor Products and Radicals',
      },
      {
        type: 'paragraph',
        text: String.raw`Logarithmic differentiation is equally powerful when $y$ is a crowded fraction of powers and roots. Instead of a page-long product and quotient calculation, taking $\ln|y|$ turns the entire expression into a sum of elementary fractions. The resulting form $y' = y \cdot (\text{sum of fractions})$ also makes verifying differential equations like $xy' = y(\cdots)$ effortless.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: String.raw`Parentheses Matter: $x^{(x^x)}$ vs. $(x^x)^x$`,
        body: [
          String.raw`Exponentiation groups from the right: $x^{x^x}$ means $x^{(x^x)}$, which gives $\ln y = x^x \ln x$. By contrast, $(x^x)^x = x^{x^2}$, which gives $\ln y = x^2 \ln x$ — a completely different function and derivative.`,
        ],
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Derive in Two Lines Instead of Guessing',
        body: [
          String.raw`On exams, always write out $\ln y = v \ln u$ and the $\frac{y'}{y}$ line instead of relying on memory. Those two lines virtually eliminate missing-term errors.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t8-ex1',
        title: String.raw`The Classic: $y = x^x$`,
        problem: String.raw`Use logarithmic differentiation to find the derivative of $y = x^x$ ($x > 0$).`,
        steps: [
          String.raw`Since $x > 0$, we have $y > 0$, so take the natural logarithm of both sides: $\ln y = \ln(x^x) = x \ln x$.`,
          String.raw`Differentiate with respect to $x$, applying the product rule on the right: $\dfrac{y'}{y} = (x)'\ln x + x(\ln x)'$.`,
          String.raw`Simplify: $\dfrac{y'}{y} = 1 \cdot \ln x + x \cdot \dfrac{1}{x} = \ln x + 1$.`,
          String.raw`Multiply both sides by $y = x^x$: $y' = x^x(\ln x + 1)$.`,
        ],
        finalAnswer: String.raw`$y' = x^x(\ln x + 1)$`,
      },
      {
        id: 'ch3-t8-ex2',
        title: String.raw`Trigonometric Base and Exponent: $y = (\cos x)^{\sin x}$`,
        problem: String.raw`Find the derivative of $y = (\cos x)^{\sin x}$ on intervals where $\cos x > 0$.`,
        steps: [
          String.raw`Take the natural log and bring the exponent down: $\ln y = \sin x \cdot \ln(\cos x)$.`,
          String.raw`Differentiate using the product rule and chain rule: $\dfrac{y'}{y} = \cos x \cdot \ln(\cos x) + \sin x \cdot \dfrac{-\sin x}{\cos x}$.`,
          String.raw`Rewrite $\dfrac{\sin x}{\cos x} = \tan x$: $\dfrac{y'}{y} = \cos x \ln(\cos x) - \sin x \tan x$.`,
          String.raw`Multiply by $y = (\cos x)^{\sin x}$: $y' = (\cos x)^{\sin x}\bigl[\cos x \ln(\cos x) - \sin x \tan x\bigr]$.`,
        ],
        finalAnswer: String.raw`$y' = (\cos x)^{\sin x}\bigl[\cos x \ln(\cos x) - \sin x \tan x\bigr]$`,
      },
      {
        id: 'ch3-t8-ex3',
        title: String.raw`Nested Logarithm: $y = (\ln x)^{\ln x}$`,
        problem: String.raw`Compute the derivative of $y = (\ln x)^{\ln x}$ for $x > 1$.`,
        steps: [
          String.raw`For $x > 1$ we have $\ln x > 0$, so the expression is well-defined and positive.`,
          String.raw`Take the natural logarithm: $\ln y = \ln x \cdot \ln(\ln x)$.`,
          String.raw`Differentiate with the product rule and $[\ln(\ln x)]' = \dfrac{1}{x\ln x}$: $\dfrac{y'}{y} = \dfrac{1}{x}\ln(\ln x) + \ln x \cdot \dfrac{1}{x\ln x}$.`,
          String.raw`Cancel $\ln x$: $\dfrac{y'}{y} = \dfrac{\ln(\ln x)}{x} + \dfrac{1}{x} = \dfrac{1 + \ln(\ln x)}{x}$.`,
          String.raw`Multiply both sides by $y$: $y' = (\ln x)^{\ln x} \cdot \dfrac{1 + \ln(\ln x)}{x}$.`,
        ],
        finalAnswer: String.raw`$y' = \dfrac{(\ln x)^{\ln x}}{x}\bigl[1 + \ln(\ln x)\bigr]$`,
      },
      {
        id: 'ch3-t8-ex4',
        title: String.raw`Power Tower: $y = x^{(x^x)}$`,
        problem: String.raw`Find the derivative of $y = x^{(x^x)}$ for $x > 0$.`,
        steps: [
          String.raw`Take the natural logarithm so the outer exponent $x^x$ drops down: $\ln y = x^x \ln x$.`,
          String.raw`Apply the product rule on the right: $\dfrac{y'}{y} = (x^x)' \ln x + x^x \cdot \dfrac{1}{x}$.`,
          String.raw`Substitute $(x^x)' = x^x(\ln x + 1)$ from Example 1: $\dfrac{y'}{y} = x^x(\ln x + 1)\ln x + x^x \cdot \dfrac{1}{x}$.`,
          String.raw`Factor out $x^x$: $\dfrac{y'}{y} = x^x\left[\ln x(\ln x + 1) + \dfrac{1}{x}\right]$.`,
          String.raw`Multiply both sides by $y = x^{(x^x)}$ to finish.`,
        ],
        finalAnswer: String.raw`$y' = x^{(x^x)} x^x \left[(\ln x)^2 + \ln x + \dfrac{1}{x}\right]$`,
      },
      {
        id: 'ch3-t8-ex5',
        title: 'Multi-Factor Rational and Radical Expression',
        problem: String.raw`Find the derivative of $y = \dfrac{(x + 1)^3 \sqrt{x^2 + 4}}{(2x - 1)^4}$ ($x \neq -1,\; x \neq \tfrac{1}{2}$) via logarithmic differentiation.`,
        steps: [
          String.raw`Because $y$ can change sign, take the log of the absolute value: $\ln |y| = \ln\left|\dfrac{(x+1)^3\sqrt{x^2+4}}{(2x-1)^4}\right|$.`,
          String.raw`Expand using logarithm laws: $\ln |y| = 3\ln|x + 1| + \dfrac{1}{2}\ln(x^2 + 4) - 4\ln|2x - 1|$.`,
          String.raw`Differentiate each term with respect to $x$: $\dfrac{y'}{y} = 3 \cdot \dfrac{1}{x + 1} + \dfrac{1}{2} \cdot \dfrac{2x}{x^2 + 4} - 4 \cdot \dfrac{2}{2x - 1}$.`,
          String.raw`Simplify and multiply by $y$: $y' = y\left(\dfrac{3}{x + 1} + \dfrac{x}{x^2 + 4} - \dfrac{8}{2x - 1}\right)$.`,
        ],
        finalAnswer: String.raw`$y' = \dfrac{(x + 1)^3 \sqrt{x^2 + 4}}{(2x - 1)^4}\left(\dfrac{3}{x + 1} + \dfrac{x}{x^2 + 4} - \dfrac{8}{2x - 1}\right)$`,
      },
      {
        id: 'ch3-t8-ex6',
        title: 'Verifying a Differential Equation',
        problem: String.raw`Verify that $y = x e^{2x}$ satisfies the differential equation $xy' = y(1 + 2x)$.`,
        steps: [
          String.raw`Method 1 (direct differentiation): By the product rule, $y' = 1 \cdot e^{2x} + x \cdot 2e^{2x} = e^{2x}(1 + 2x)$.`,
          String.raw`Compute the left-hand side: $xy' = x e^{2x}(1 + 2x)$. The right-hand side is $y(1 + 2x) = x e^{2x}(1 + 2x)$, so the equation holds identically.`,
          String.raw`Method 2 (logarithmic shortcut, $x \neq 0$): $\ln|y| = \ln|x| + 2x \implies \dfrac{y'}{y} = \dfrac{1}{x} + 2 = \dfrac{1 + 2x}{x}$. Cross-multiplying immediately yields $xy' = y(1 + 2x)$. At $x = 0$, $0 = 0$ also holds.`,
        ],
        finalAnswer: String.raw`$xy' = x e^{2x}(1 + 2x) = y(1 + 2x)$, so the equation holds for all $x \in \mathbb{R}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t8-q1',
        difficulty: 'Temel',
        prompt: String.raw`Find the derivative of $y = (1 + x^2)^x$.`,
        hint: String.raw`Write $\ln y = x\ln(1 + x^2)$ and apply the product rule on the right.`,
        answer: String.raw`$y' = (1 + x^2)^x\left[\ln(1 + x^2) + \dfrac{2x^2}{1 + x^2}\right]$`,
        steps: [
          String.raw`Since $1 + x^2 > 0$ for all $x \in \mathbb{R}$, we have $\ln y = x\ln(1 + x^2)$.`,
          String.raw`Differentiating gives $\dfrac{y'}{y} = 1 \cdot \ln(1 + x^2) + x \cdot \dfrac{2x}{1 + x^2} = \ln(1 + x^2) + \dfrac{2x^2}{1 + x^2}$.`,
          String.raw`Multiply by $y = (1 + x^2)^x$ to obtain the answer.`,
        ],
      },
      {
        id: 'ch3-t8-q2',
        difficulty: 'Orta',
        prompt: String.raw`For $f(x) = x^{\sin x}$ ($x > 0$), evaluate $f'\!\left(\dfrac{\pi}{2}\right)$.`,
        hint: String.raw`Find $f'(x)$ from $\ln y = \sin x \ln x$, then substitute $x = \pi/2$.`,
        answer: String.raw`$f'\!\left(\dfrac{\pi}{2}\right) = 1$`,
        steps: [
          String.raw`$\ln y = \sin x \cdot \ln x \implies \dfrac{y'}{y} = \cos x \ln x + \dfrac{\sin x}{x}$.`,
          String.raw`Thus $f'(x) = x^{\sin x}\left(\cos x \ln x + \dfrac{\sin x}{x}\right)$.`,
          String.raw`Plug in $x = \dfrac{\pi}{2}$ (using $\sin\!\dfrac{\pi}{2} = 1$ and $\cos\!\dfrac{\pi}{2} = 0$): $f'\!\left(\dfrac{\pi}{2}\right) = \left(\dfrac{\pi}{2}\right)^1\left(0 + \dfrac{1}{\pi/2}\right) = \dfrac{\pi}{2} \cdot \dfrac{2}{\pi} = 1$.`,
        ],
      },
      {
        id: 'ch3-t8-q3',
        difficulty: 'Orta',
        prompt: String.raw`Find and simplify the derivative of $y = x^{\ln x}$ for $x > 0$.`,
        hint: String.raw`Differentiate $\ln y = (\ln x)^2$ with the power and chain rules.`,
        answer: String.raw`$y' = 2 x^{\ln x - 1} \ln x$`,
        steps: [
          String.raw`Take the natural log of both sides: $\ln y = \ln x \cdot \ln x = (\ln x)^2$.`,
          String.raw`Differentiate: $\dfrac{y'}{y} = 2\ln x \cdot \dfrac{1}{x} = \dfrac{2\ln x}{x}$.`,
          String.raw`Multiply by $y = x^{\ln x}$: $y' = x^{\ln x} \cdot \dfrac{2\ln x}{x} = 2 x^{\ln x - 1} \ln x$.`,
        ],
      },
      {
        id: 'ch3-t8-q4',
        difficulty: 'İleri',
        prompt: String.raw`Compute the derivative of $y = \left(1 + \dfrac{1}{x}\right)^x$ for $x > 0$.`,
        hint: String.raw`Use $\ln y = x\ln\!\left(1 + \frac{1}{x}\right)$ and note $\left(1 + \frac{1}{x}\right)' = -\frac{1}{x^2}$.`,
        answer: String.raw`$y' = \left(1 + \dfrac{1}{x}\right)^x\left[\ln\!\left(1 + \dfrac{1}{x}\right) - \dfrac{1}{x + 1}\right]$`,
        steps: [
          String.raw`Write $\ln y = x\ln\!\left(1 + \dfrac{1}{x}\right)$ and differentiate both sides.`,
          String.raw`$\dfrac{y'}{y} = \ln\!\left(1 + \dfrac{1}{x}\right) + x \cdot \dfrac{-1/x^2}{1 + 1/x}$.`,
          String.raw`Simplify the second term: $\dfrac{-1/x}{(x + 1)/x} = -\dfrac{1}{x + 1}$.`,
          String.raw`Multiply by $y$: $y' = \left(1 + \dfrac{1}{x}\right)^x\left[\ln\!\left(1 + \dfrac{1}{x}\right) - \dfrac{1}{x + 1}\right]$.`,
        ],
      },
      {
        id: 'ch3-t8-q5',
        difficulty: 'İleri',
        prompt: String.raw`Show that $y = x e^{-x^2/2}$ satisfies $xy' = y(1 - x^2)$.`,
        hint: String.raw`Verify directly with the product rule, or for $x \neq 0$ differentiate $\ln|y| = \ln|x| - \frac{x^2}{2}$.`,
        answer: String.raw`$xy' = x e^{-x^2/2}(1 - x^2) = y(1 - x^2)$ (verified)`,
        steps: [
          String.raw`By the product and chain rules: $y' = 1 \cdot e^{-x^2/2} + x \cdot (-x) e^{-x^2/2} = e^{-x^2/2}(1 - x^2)$.`,
          String.raw`Multiply both sides by $x$: $xy' = x e^{-x^2/2}(1 - x^2) = y(1 - x^2)$.`,
          String.raw`Logarithmic check ($x \neq 0$): $\ln|y| = \ln|x| - \dfrac{x^2}{2} \implies \dfrac{y'}{y} = \dfrac{1}{x} - x = \dfrac{1 - x^2}{x} \implies xy' = y(1 - x^2)$. At $x = 0$, $0 = 0$ holds as well.`,
        ],
      },
    ],
  },

  // =========================================================================
  // 3.9 Derivatives of Hyperbolic Functions
  // =========================================================================
  {
    id: 'ch3-t9',
    chapterId: 'ch3',
    number: '3.9',
    title: 'Derivatives of Hyperbolic Functions',
    shortSummary: String.raw`Derivatives of $\sinh, \cosh, \tanh, \coth, \operatorname{sech}$, and $\operatorname{csch}$ compared against trig signs.`,
    pdfPages: 'Book pp. 137–138',
    blocks: [
      {
        type: 'heading',
        text: 'Starting from Exponential Definitions',
      },
      {
        type: 'paragraph',
        text: String.raw`Because hyperbolic functions are built directly from $e^x$ and $e^{-x}$ (Section 1.7), deriving their derivatives requires no new limits — just $(e^x)' = e^x$ and $(e^{-x})' = -e^{-x}$.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\sinh x &= \frac{e^x - e^{-x}}{2}, & \cosh x &= \frac{e^x + e^{-x}}{2}, & \tanh x &= \frac{\sinh x}{\cosh x} \\
\coth x &= \frac{\cosh x}{\sinh x}, & \operatorname{sech} x &= \frac{1}{\cosh x}, & \operatorname{csch} x &= \frac{1}{\sinh x}
\end{aligned}`,
        caption: 'Definitions of the six hyperbolic functions (recall also $\\cosh^2 x - \\sinh^2 x = 1$)',
      },
      {
        type: 'heading',
        text: 'Deriving All Six Hyperbolic Derivatives',
      },
      {
        type: 'paragraph',
        text: String.raw`First differentiate $\sinh x$ and $\cosh x$ straight from their exponential definitions:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(\sinh x)' &= \left(\frac{e^x - e^{-x}}{2}\right)' = \frac{e^x - (-e^{-x})}{2} = \frac{e^x + e^{-x}}{2} = \cosh x \\
(\cosh x)' &= \left(\frac{e^x + e^{-x}}{2}\right)' = \frac{e^x + (-e^{-x})}{2} = \frac{e^x - e^{-x}}{2} = \sinh x
\end{aligned}`,
        caption: 'Notice there is NO minus sign on $(\\cosh x)\'$',
      },
      {
        type: 'paragraph',
        text: String.raw`Next apply the quotient rule and the fundamental identity $\cosh^2 x - \sinh^2 x = 1$ to obtain the derivatives of $\tanh x$ and $\coth x$:`,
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
        text: String.raw`Finally apply the chain rule to $\operatorname{sech} x = (\cosh x)^{-1}$ and $\operatorname{csch} x = (\sinh x)^{-1}$:`,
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
        text: 'Side-by-Side Sign Comparison with Trigonometric Derivatives',
      },
      {
        type: 'paragraph',
        text: String.raw`The two families share identical algebraic shapes — only the minus signs move. This side-by-side table makes the contrast crystal clear:`,
      },
      {
        type: 'table',
        caption: 'Sign comparison between trigonometric and hyperbolic derivatives',
        headers: ['Trigonometric Derivative', 'Hyperbolic Derivative', 'Sign Comparison'],
        rows: [
          [String.raw`$(\sin x)' = \cos x$`, String.raw`$(\sinh x)' = \cosh x$`, 'Both $+$'],
          [String.raw`$(\cos x)' = -\sin x$`, String.raw`$(\cosh x)' = +\sinh x$`, 'DIFFERENT: $\\cosh$ is positive'],
          [String.raw`$(\tan x)' = \sec^2 x$`, String.raw`$(\tanh x)' = \operatorname{sech}^2 x$`, 'Both $+$'],
          [String.raw`$(\cot x)' = -\csc^2 x$`, String.raw`$(\coth x)' = -\operatorname{csch}^2 x$`, 'Both $-$'],
          [String.raw`$(\sec x)' = +\sec x \tan x$`, String.raw`$(\operatorname{sech} x)' = -\operatorname{sech} x \tanh x$`, 'DIFFERENT: $\\operatorname{sech}$ is negative'],
          [String.raw`$(\csc x)' = -\csc x \cot x$`, String.raw`$(\operatorname{csch} x)' = -\operatorname{csch} x \coth x$`, 'Both $-$'],
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'An Easy Memory Rule for the Signs',
        body: [
          String.raw`In trigonometry, every "co-" function ($\cos, \cot, \csc$) carries a minus sign. In hyperbolic calculus, the first three ($\sinh, \cosh, \tanh$) are positive and the last three ($\coth, \operatorname{sech}, \operatorname{csch}$) are negative. That matches geometry too: $\cosh x$ increases for $x > 0$ while $\operatorname{sech} x = 1/\cosh x$ decreases for $x > 0$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Chain Rule and Useful Identities',
        body: [
          String.raw`Multiply by $u'(x)$ for composite arguments, e.g. $[\sinh u(x)]' = \cosh u(x) \cdot u'(x)$. The three identities below appear frequently when simplifying:`,
        ],
        latex: String.raw`\cosh^2 x - \sinh^2 x = 1, \qquad 1 - \tanh^2 x = \operatorname{sech}^2 x, \qquad \coth^2 x - 1 = \operatorname{csch}^2 x`,
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t9-ex1',
        title: 'Simplifying via the Exponential Definition',
        problem: String.raw`Find and simplify the derivative of $y = \cosh(\ln x)$ for $x > 0$.`,
        steps: [
          String.raw`By the chain rule, $y' = \sinh(\ln x) \cdot (\ln x)' = \dfrac{1}{x}\sinh(\ln x)$.`,
          String.raw`Write $\sinh$ using its exponential definition: $\sinh(\ln x) = \dfrac{e^{\ln x} - e^{-\ln x}}{2}$.`,
          String.raw`Since $e^{\ln x} = x$ and $e^{-\ln x} = \dfrac{1}{x}$, we get $\sinh(\ln x) = \dfrac{x - 1/x}{2} = \dfrac{x^2 - 1}{2x}$.`,
          String.raw`Multiply by $\dfrac{1}{x}$: $y' = \dfrac{1}{x} \cdot \dfrac{x^2 - 1}{2x} = \dfrac{x^2 - 1}{2x^2}$.`,
        ],
        finalAnswer: String.raw`$y' = \dfrac{x^2 - 1}{2x^2}$`,
      },
      {
        id: 'ch3-t9-ex2',
        title: 'Composition of Inverse Trig and Hyperbolic',
        problem: String.raw`For $f(x) = \arctan(\tanh x)$, compute $f'(0)$.`,
        steps: [
          String.raw`Combine $(\arctan u)' = \dfrac{u'}{1 + u^2}$ with $(\tanh x)' = \operatorname{sech}^2 x$.`,
          String.raw`$f'(x) = \dfrac{(\tanh x)'}{1 + \tanh^2 x} = \dfrac{\operatorname{sech}^2 x}{1 + \tanh^2 x}$.`,
          String.raw`At $x = 0$, $\tanh 0 = 0$ and $\cosh 0 = 1 \implies \operatorname{sech} 0 = 1$.`,
          String.raw`Substitute: $f'(0) = \dfrac{1^2}{1 + 0^2} = 1$.`,
        ],
        finalAnswer: String.raw`$f'(0) = 1$`,
      },
      {
        id: 'ch3-t9-ex3',
        title: 'Identity Collapse Inside a Log-Hyperbolic Derivative',
        problem: String.raw`Given $f(x) = \ln(\sinh 3x) - \ln(\cosh 3x)$ ($x > 0$), evaluate $f'\!\left(\dfrac{\ln 2}{3}\right)$.`,
        steps: [
          String.raw`Differentiate with the log and chain rules: $f'(x) = \dfrac{3\cosh 3x}{\sinh 3x} - \dfrac{3\sinh 3x}{\cosh 3x}$.`,
          String.raw`Combine over a common denominator: $f'(x) = \dfrac{3(\cosh^2 3x - \sinh^2 3x)}{\sinh 3x \cosh 3x}$.`,
          String.raw`Apply $\cosh^2 3x - \sinh^2 3x = 1$: $f'(x) = \dfrac{3}{\sinh 3x \cosh 3x}$.`,
          String.raw`At $x = \dfrac{\ln 2}{3}$, we have $3x = \ln 2$, so $\sinh(\ln 2) = \dfrac{2 - 1/2}{2} = \dfrac{3}{4}$ and $\cosh(\ln 2) = \dfrac{2 + 1/2}{2} = \dfrac{5}{4}$.`,
          String.raw`Substitute: $f'\!\left(\dfrac{\ln 2}{3}\right) = \dfrac{3}{(3/4)(5/4)} = \dfrac{3}{15/16} = \dfrac{16}{5}$.`,
        ],
        finalAnswer: String.raw`$f'\!\left(\dfrac{\ln 2}{3}\right) = \dfrac{16}{5}$`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t9-q1',
        difficulty: 'Temel',
        prompt: String.raw`Find the derivative of $y = \sinh\sqrt{x}$ for $x > 0$.`,
        hint: String.raw`Use $(\sinh u)' = \cosh u \cdot u'$ with $u = \sqrt{x}$.`,
        answer: String.raw`$y' = \dfrac{\cosh\sqrt{x}}{2\sqrt{x}}$`,
        steps: [
          String.raw`For $u(x) = \sqrt{x}$, we have $u'(x) = \dfrac{1}{2\sqrt{x}}$.`,
          String.raw`By the chain rule, $y' = \cosh\sqrt{x} \cdot \dfrac{1}{2\sqrt{x}} = \dfrac{\cosh\sqrt{x}}{2\sqrt{x}}$.`,
        ],
      },
      {
        id: 'ch3-t9-q2',
        difficulty: 'Temel',
        prompt: String.raw`Compute the derivative of $y = x\sinh x - \cosh x$.`,
        hint: String.raw`Apply the product rule to the first term, and remember $(\cosh x)' = +\sinh x$.`,
        answer: String.raw`$y' = x\cosh x$`,
        steps: [
          String.raw`By the product rule, $(x\sinh x)' = 1 \cdot \sinh x + x\cosh x$.`,
          String.raw`Subtract $(\cosh x)' = \sinh x$: $y' = \sinh x + x\cosh x - \sinh x = x\cosh x$.`,
        ],
      },
      {
        id: 'ch3-t9-q3',
        difficulty: 'Orta',
        prompt: String.raw`Find the derivative of $y = \coth^3(4x)$ ($x \neq 0$).`,
        hint: String.raw`Apply a three-layer chain rule: cube, then $\coth$, then $4x$.`,
        answer: String.raw`$y' = -12\coth^2(4x)\operatorname{csch}^2(4x)$`,
        steps: [
          String.raw`Power rule first: $y' = 3\coth^2(4x) \cdot [\coth(4x)]'$.`,
          String.raw`Then $[\coth(4x)]' = -\operatorname{csch}^2(4x) \cdot 4 = -4\operatorname{csch}^2(4x)$.`,
          String.raw`Multiply together: $y' = -12\coth^2(4x)\operatorname{csch}^2(4x)$.`,
        ],
      },
      {
        id: 'ch3-t9-q4',
        difficulty: 'İleri',
        prompt: String.raw`Differentiate $y = \operatorname{sech}^2 x + \tanh^2 x$ to prove it equals a constant $c$, and determine the value of $c$.`,
        hint: String.raw`Use $(\operatorname{sech} x)' = -\operatorname{sech} x \tanh x$ and $(\tanh x)' = \operatorname{sech}^2 x$, then evaluate at $x = 0$.`,
        answer: String.raw`$y' = 0$ and $c = 1$`,
        steps: [
          String.raw`Differentiate each term via the chain rule: $y' = 2\operatorname{sech} x \cdot (-\operatorname{sech} x \tanh x) + 2\tanh x \cdot \operatorname{sech}^2 x$.`,
          String.raw`Combine: $y' = -2\operatorname{sech}^2 x \tanh x + 2\operatorname{sech}^2 x \tanh x = 0$.`,
          String.raw`Since $y' = 0$ on all of $\mathbb{R}$, $y$ is a constant $c$. Evaluating at $x = 0$ gives $c = \operatorname{sech}^2 0 + \tanh^2 0 = 1 + 0 = 1$ (a direct consequence of $1 - \tanh^2 x = \operatorname{sech}^2 x$).`,
        ],
      },
    ],
  },

  // =========================================================================
  // 3.10 Derivatives of Inverse Hyperbolic Functions
  // =========================================================================
  {
    id: 'ch3-t10',
    chapterId: 'ch3',
    number: '3.10',
    title: 'Derivatives of Inverse Hyperbolic Functions',
    shortSummary: String.raw`Derivatives of $\operatorname{arcsinh}, \operatorname{arccosh}, \operatorname{arctanh}, \operatorname{arccoth}, \operatorname{arcsech}$, and $\operatorname{arccsch}$ with domain conditions.`,
    pdfPages: 'Book pp. 139–140',
    blocks: [
      {
        type: 'heading',
        text: 'Two Paths, One Answer: Inverse Rule vs. Logarithmic Form',
      },
      {
        type: 'paragraph',
        text: String.raw`In Section 1.7 we saw that every inverse hyperbolic function has an explicit logarithmic formula. That gives us two ways to derive their derivatives: (1) the inverse function rule with hyperbolic identities, and (2) differentiating the logarithmic form directly. Showing both confirms why the algebra agrees down to every sign.`,
      },
      {
        type: 'heading',
        text: String.raw`1. Deriving $(\operatorname{arcsinh} x)'$ and $(\operatorname{arccosh} x)'$`,
      },
      {
        type: 'paragraph',
        text: String.raw`For $y = \operatorname{arcsinh} x \iff x = \sinh y$ ($x \in \mathbb{R}$), we have $\cosh y = +\sqrt{1 + \sinh^2 y} = \sqrt{x^2 + 1}$ because $\cosh y \ge 1 > 0$ everywhere:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\text{Inverse rule:}\quad (\operatorname{arcsinh} x)' &= \frac{1}{(\sinh y)'} = \frac{1}{\cosh y} = \frac{1}{\sqrt{x^2 + 1}} \\[6pt]
\text{Logarithmic form:}\quad \left[\ln\!\left(x + \sqrt{x^2 + 1}\right)\right]' &= \frac{1 + \dfrac{x}{\sqrt{x^2 + 1}}}{x + \sqrt{x^2 + 1}} = \frac{\sqrt{x^2 + 1} + x}{\sqrt{x^2 + 1}\left(x + \sqrt{x^2 + 1}\right)} = \frac{1}{\sqrt{x^2 + 1}}
\end{aligned}`,
        caption: String.raw`Valid for all $x \in \mathbb{R}$`,
      },
      {
        type: 'paragraph',
        text: String.raw`For $y = \operatorname{arccosh} x \iff x = \cosh y$ with principal branch $y \ge 0$ ($x \ge 1$), whenever $x > 1$ ($y > 0$) we have $\sinh y = +\sqrt{\cosh^2 y - 1} = \sqrt{x^2 - 1} > 0$:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\text{Inverse rule:}\quad (\operatorname{arccosh} x)' &= \frac{1}{(\cosh y)'} = \frac{1}{\sinh y} = \frac{1}{\sqrt{x^2 - 1}} && (x > 1) \\[6pt]
\text{Logarithmic form:}\quad \left[\ln\!\left(x + \sqrt{x^2 - 1}\right)\right]' &= \frac{1 + \dfrac{x}{\sqrt{x^2 - 1}}}{x + \sqrt{x^2 - 1}} = \frac{\sqrt{x^2 - 1} + x}{\sqrt{x^2 - 1}\left(x + \sqrt{x^2 - 1}\right)} = \frac{1}{\sqrt{x^2 - 1}} && (x > 1)
\end{aligned}`,
        caption: String.raw`At the endpoint $x = 1$ the denominator vanishes, so differentiability requires $x > 1$`,
      },
      {
        type: 'heading',
        text: String.raw`2. Deriving $(\operatorname{arctanh} x)'$ and $(\operatorname{arccoth} x)'$`,
      },
      {
        type: 'paragraph',
        text: String.raw`Here is a remarkable fact: even though $\operatorname{arctanh} x$ ($|x| < 1$) and $\operatorname{arccoth} x$ ($|x| > 1$) live on completely disjoint domains, their derivatives share the exact same algebraic formula! First, for $\operatorname{arctanh} x$ ($|x| < 1$):`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\text{Inverse rule:}\quad (\operatorname{arctanh} x)' &= \frac{1}{\operatorname{sech}^2 y} = \frac{1}{1 - \tanh^2 y} = \frac{1}{1 - x^2} && (|x| < 1) \\[6pt]
\text{Logarithmic form:}\quad \left[\frac{1}{2}\ln\frac{1 + x}{1 - x}\right]' &= \frac{1}{2}\left(\frac{1}{1 + x} - \frac{-1}{1 - x}\right) = \frac{1}{2}\cdot\frac{(1 - x) + (1 + x)}{1 - x^2} = \frac{1}{1 - x^2} && (|x| < 1)
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`Now do the exact same two calculations for $\operatorname{arccoth} x$ ($|x| > 1$):`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\text{Inverse rule:}\quad (\operatorname{arccoth} x)' &= \frac{1}{-\operatorname{csch}^2 y} = \frac{1}{1 - \coth^2 y} = \frac{1}{1 - x^2} && (|x| > 1) \\[6pt]
\text{Logarithmic form:}\quad \left[\frac{1}{2}\ln\frac{x + 1}{x - 1}\right]' &= \frac{1}{2}\left(\frac{1}{x + 1} - \frac{1}{x - 1}\right) = \frac{1}{2}\cdot\frac{(x - 1) - (x + 1)}{x^2 - 1} = \frac{-1}{x^2 - 1} = \frac{1}{1 - x^2} && (|x| > 1)
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: String.raw`Critical Sign Check: Both Equal $\dfrac{1}{1 - x^2}$`,
        body: [
          String.raw`Some printings (including a typesetting swap on page 139 of Balcı's textbook) mistakenly write $\frac{1}{x^2 - 1}$ for $(\operatorname{arctanh} x)'$. Monotonicity catches that typo immediately:`,
          String.raw`Since $\operatorname{arctanh} x$ is strictly increasing on $(-1, 1)$, its derivative must be positive there — and indeed $\frac{1}{1 - x^2} > 0$ whenever $|x| < 1$.`,
          String.raw`Since $\operatorname{arccoth} x$ is strictly decreasing on $(-\infty, -1)$ and $(1, \infty)$, its derivative must be negative there — and indeed $\frac{1}{1 - x^2} < 0$ whenever $|x| > 1$.`,
        ],
      },
      {
        type: 'heading',
        text: String.raw`3. Deriving $(\operatorname{arcsech} x)'$ and $(\operatorname{arccsch} x)'$`,
      },
      {
        type: 'paragraph',
        text: String.raw`For $y = \operatorname{arcsech} x$, we restrict to $y \ge 0$ and $0 < x \le 1$. On $0 < x < 1$ ($y > 0$), $\tanh y = +\sqrt{1 - \operatorname{sech}^2 y} = \sqrt{1 - x^2} > 0$:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(\operatorname{arcsech} x)' &= \frac{1}{-\operatorname{sech} y \tanh y} = -\frac{1}{x\sqrt{1 - x^2}} && (0 < x < 1) \\[6pt]
\text{Logarithmic check:}\quad \left[\ln\frac{1 + \sqrt{1 - x^2}}{x}\right]' &= \frac{\dfrac{-x}{\sqrt{1 - x^2}}}{1 + \sqrt{1 - x^2}} - \frac{1}{x} = \frac{-x^2 - \sqrt{1 - x^2} - (1 - x^2)}{x\sqrt{1 - x^2}\left(1 + \sqrt{1 - x^2}\right)} = -\frac{1}{x\sqrt{1 - x^2}}
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`Meanwhile, $y = \operatorname{arccsch} x$ is strictly decreasing on both $(-\infty, 0)$ and $(0, \infty)$! Since $\coth y = \operatorname{sgn}(x)\sqrt{1 + \operatorname{csch}^2 y} = \frac{|x|}{x}\sqrt{1 + x^2}$, we get $x \cdot \coth y = |x|\sqrt{1 + x^2} > 0$, so the denominator carries an absolute value to keep the derivative negative for negative $x$ as well:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(\operatorname{arccsch} x)' &= \frac{1}{-\operatorname{csch} y \coth y} = -\frac{1}{|x|\sqrt{1 + x^2}} && (x \neq 0) \\[4pt]
\text{When } x > 0,\; |x| = x \implies (\operatorname{arccsch} x)' &= -\frac{1}{x\sqrt{1 + x^2}}
\end{aligned}`,
        caption: String.raw`Notice $|x|$ ensures the derivative stays negative for both $x > 0$ and $x < 0$`,
      },
      {
        type: 'heading',
        text: 'Complete Table of Inverse Hyperbolic Derivatives',
      },
      {
        type: 'table',
        caption: 'Logarithmic forms, derivatives, and differentiability domains',
        headers: ['Function', 'Logarithmic Form', 'Derivative', 'Differentiable Domain'],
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
        title: 'Quick Comparison with Inverse Trigonometric Derivatives',
        body: [
          String.raw`Compare $\arcsin x \leftrightarrow \dfrac{1}{\sqrt{1 - x^2}}$ with $\operatorname{arcsinh} x \leftrightarrow \dfrac{1}{\sqrt{x^2 + 1}}$ and $\operatorname{arccosh} x \leftrightarrow \dfrac{1}{\sqrt{x^2 - 1}}$, and compare $\arctan x \leftrightarrow \dfrac{1}{1 + x^2}$ with $\operatorname{arctanh} x \leftrightarrow \dfrac{1}{1 - x^2}$. Every sign flip comes directly from replacing $\cos^2 + \sin^2 = 1$ with $\cosh^2 - \sinh^2 = 1$.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t10-ex1',
        title: String.raw`Keeping Track of Absolute Value: $\operatorname{arcsinh}(\tan x)$`,
        problem: String.raw`Find and simplify the derivative of $y = \operatorname{arcsinh}(\tan x)$ ($\cos x \neq 0$).`,
        steps: [
          String.raw`Apply the chain rule $(\operatorname{arcsinh} u)' = \dfrac{u'}{\sqrt{u^2 + 1}}$ with $u(x) = \tan x$.`,
          String.raw`Since $u'(x) = \sec^2 x = 1 + \tan^2 x$, we get $y' = \dfrac{1 + \tan^2 x}{\sqrt{1 + \tan^2 x}} = \sqrt{1 + \tan^2 x}$.`,
          String.raw`Substitute $1 + \tan^2 x = \dfrac{1}{\cos^2 x}$: $y' = \sqrt{\dfrac{1}{\cos^2 x}} = \dfrac{1}{\sqrt{\cos^2 x}}$.`,
          String.raw`Because the principal square root is always nonnegative, $\sqrt{\cos^2 x} = |\cos x|$, giving $y' = \dfrac{1}{|\cos x|} = |\sec x|$.`,
        ],
        finalAnswer: String.raw`$y' = \dfrac{1}{|\cos x|} = |\sec x|$`,
      },
      {
        id: 'ch3-t10-ex2',
        title: String.raw`Point Evaluation Using the Log Form: $x^2 \operatorname{arccsch}(x^2)$`,
        problem: String.raw`Given $f(x) = x^2 \operatorname{arccsch}(x^2)$ ($x \neq 0$), compute $f'(1)$.`,
        steps: [
          String.raw`For all $x \neq 0$, we have $x^2 > 0$, so $|x^2| = x^2$. Apply the product and chain rules:`,
          String.raw`$f'(x) = 2x \operatorname{arccsch}(x^2) + x^2 \cdot \left(-\dfrac{1}{x^2\sqrt{1 + (x^2)^2}}\right) \cdot 2x$.`,
          String.raw`Cancel $x^2$ and factor out $2x$: $f'(x) = 2x\left[\operatorname{arccsch}(x^2) - \dfrac{1}{\sqrt{1 + x^4}}\right]$.`,
          String.raw`Substitute $x = 1$: $f'(1) = 2\left(\operatorname{arccsch} 1 - \dfrac{1}{\sqrt{2}}\right)$.`,
          String.raw`From the logarithmic form for $x > 0$ ($\operatorname{arccsch} x = \ln\dfrac{1+\sqrt{1+x^2}}{x}$), we find $\operatorname{arccsch} 1 = \ln(1 + \sqrt{2})$.`,
          String.raw`Therefore $f'(1) = 2\ln(1 + \sqrt{2}) - \dfrac{2}{\sqrt{2}} = \ln\!\bigl((1 + \sqrt{2})^2\bigr) - \sqrt{2} = \ln(3 + 2\sqrt{2}) - \sqrt{2}$.`,
        ],
        finalAnswer: String.raw`$f'(1) = \ln(3 + 2\sqrt{2}) - \sqrt{2}$`,
      },
      {
        id: 'ch3-t10-ex3',
        title: String.raw`Product Rule and Sign Sanity Check: $(1 - x)\operatorname{arctanh} x$`,
        problem: String.raw`For $f(x) = (1 - x)\operatorname{arctanh} x$ ($|x| < 1$), compute $f'(0)$.`,
        steps: [
          String.raw`On $|x| < 1$, use the true (positive!) derivative $(\operatorname{arctanh} x)' = \dfrac{1}{1 - x^2}$.`,
          String.raw`By the product rule: $f'(x) = (-1)\operatorname{arctanh} x + (1 - x) \cdot \dfrac{1}{1 - x^2}$.`,
          String.raw`Factor $1 - x^2 = (1 - x)(1 + x)$ and cancel $(1 - x)$: $f'(x) = -\operatorname{arctanh} x + \dfrac{1}{1 + x}$.`,
          String.raw`Set $x = 0$ (using $\operatorname{arctanh} 0 = 0$): $f'(0) = 0 + \dfrac{1}{1 + 0} = 1$.`,
          String.raw`Sanity check: near $x = 0$, $\operatorname{arctanh} x \approx x$, so $f(x) \approx (1 - x)x = x - x^2$, whose slope at the origin is indeed $+1$.`,
        ],
        finalAnswer: String.raw`$f'(0) = 1$`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t10-q1',
        difficulty: 'Temel',
        prompt: String.raw`Find the derivative of $y = \operatorname{arcsinh}(2x)$.`,
        hint: String.raw`Use $\dfrac{u'}{\sqrt{u^2 + 1}}$ with $u(x) = 2x$.`,
        answer: String.raw`$y' = \dfrac{2}{\sqrt{4x^2 + 1}}$`,
        steps: [
          String.raw`With $u(x) = 2x$, we have $u'(x) = 2$ and $u^2 + 1 = 4x^2 + 1$.`,
          String.raw`By the chain rule, $y' = \dfrac{2}{\sqrt{4x^2 + 1}}$ for all $x \in \mathbb{R}$.`,
        ],
      },
      {
        id: 'ch3-t10-q2',
        difficulty: 'Orta',
        prompt: String.raw`Compute the derivative of $y = \operatorname{arccosh}(x^2)$ for $|x| > 1$.`,
        hint: String.raw`The condition $u(x) = x^2 > 1$ holds when $|x| > 1$; note $u' = 2x$.`,
        answer: String.raw`$y' = \dfrac{2x}{\sqrt{x^4 - 1}}$`,
        steps: [
          String.raw`Differentiability requires $x^2 > 1$, i.e. $|x| > 1$.`,
          String.raw`By the chain rule, $y' = \dfrac{(x^2)'}{\sqrt{(x^2)^2 - 1}} = \dfrac{2x}{\sqrt{x^4 - 1}}$.`,
        ],
      },
      {
        id: 'ch3-t10-q3',
        difficulty: 'Orta',
        prompt: String.raw`Find and simplify the derivative of $y = \operatorname{arctanh}(\cos x)$ for $x \neq k\pi$ ($k \in \mathbb{Z}$).`,
        hint: String.raw`Use $(\operatorname{arctanh} u)' = \dfrac{u'}{1 - u^2}$ and simplify with $1 - \cos^2 x = \sin^2 x$.`,
        answer: String.raw`$y' = -\csc x$`,
        steps: [
          String.raw`When $x \neq k\pi$, we have $|\cos x| < 1$, so the function is defined and differentiable.`,
          String.raw`By the chain rule: $y' = \dfrac{(\cos x)'}{1 - \cos^2 x} = \dfrac{-\sin x}{\sin^2 x} = -\dfrac{1}{\sin x} = -\csc x$.`,
          String.raw`Sign check: on $(0, \pi)$, $\cos x$ decreases while $\operatorname{arctanh}$ increases, so the composite must decrease — matching $-\csc x < 0$.`,
        ],
      },
      {
        id: 'ch3-t10-q4',
        difficulty: 'İleri',
        prompt: String.raw`On the interval $0 < x < 1$, find and simplify the derivative of $y = \operatorname{arccosh}(x^2 + 1) + \operatorname{arctanh} x$.`,
        hint: String.raw`Factor $(x^2 + 1)^2 - 1 = x^4 + 2x^2 = x^2(x^2 + 2)$, and use $\sqrt{x^2} = x$ since $x > 0$.`,
        answer: String.raw`$y' = \dfrac{2}{\sqrt{x^2 + 2}} + \dfrac{1}{1 - x^2}$`,
        steps: [
          String.raw`The first term requires $x^2 + 1 > 1$ ($x \neq 0$) and the second requires $|x| < 1$; both hold on $0 < x < 1$.`,
          String.raw`First term: $\dfrac{(x^2 + 1)'}{\sqrt{(x^2 + 1)^2 - 1}} = \dfrac{2x}{\sqrt{x^4 + 2x^2}} = \dfrac{2x}{|x|\sqrt{x^2 + 2}}$.`,
          String.raw`Since $x > 0$, $|x| = x$ cancels to give $\dfrac{2}{\sqrt{x^2 + 2}}$. (Note: on $-1 < x < 0$ this term becomes $-\dfrac{2}{\sqrt{x^2 + 2}}$.)`,
          String.raw`Adding $(\operatorname{arctanh} x)' = \dfrac{1}{1 - x^2}$ yields $y' = \dfrac{2}{\sqrt{x^2 + 2}} + \dfrac{1}{1 - x^2}$.`,
        ],
      },
    ],
  },
];
