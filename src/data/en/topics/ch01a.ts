import type { TopicContent } from '../../../types/curriculum';

export const CH01A_TOPICS_EN: TopicContent[] = [
  {
    id: 'ch1-t1',
    chapterId: 'ch1',
    number: '1.1',
    title: 'The Function Concept',
    shortSummary:
      'Domain and range, operations, monotonicity, even/odd, periodic, composite, and inverse functions.',
    pdfPages: 'Book pp. 35–44',
    blocks: [
      { type: 'heading', text: '1. What Is a Function? The Intuition Behind the Rule' },
      {
        type: 'paragraph',
        text: 'Think of a function as a reliable machine: feed in any valid input, and it produces exactly one output. If feeding the same number $x$ sometimes returned $3$ and sometimes returned $5$, the machine would no longer be deterministic, so it would not be a function. In mathematics we capture that exact requirement using sets.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Function, Domain, Codomain, and Range',
        body: [
          'Let $A$ and $B$ be nonempty sets. A rule $f$ that assigns to each element of $A$ one and only one element of $B$ is called a **function** from $A$ to $B$, written $f: A \\to B$.',
          'The set $A$ is the **domain**, $B$ is the **codomain**, and the set of all actual outputs $f(A) = \\{f(x) : x \\in A\\} \\subseteq B$ is the **range** (image).',
          'For a subset $F \\subseteq B$, the set $f^{-1}(F) = \\{x \\in A : f(x) \\in F\\}$ is the **preimage** of $F$ under $f$; this notation collects the inputs mapping into $F$ and does not assume an inverse function exists.',
        ],
      },
      {
        type: 'paragraph',
        text: 'In single-variable calculus we almost always work with real-valued functions of a real variable ($A \\subseteq \\mathbb{R}$, $B = \\mathbb{R}$). When no domain is stated explicitly, we take the largest set of real numbers $x$ for which the formula yields a real number; this is the **natural domain**. Also, two functions are equal ($f = g$) only when both their domains and their outputs match everywhere. Thus $f(x) = x + 1$ and $g(x) = \\frac{x^2 - 1}{x - 1}$ are not equal, because $g$ is undefined at $x = 1$.',
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Three Core Restrictions for Finding Natural Domains',
        body: [
          '**Denominators:** In $\\frac{P(x)}{Q(x)}$, we must have $Q(x) \\neq 0$, since division by zero is undefined.',
          '**Even-index radicals:** For $\\sqrt[2n]{u(x)}$ to be real, we need $u(x) \\ge 0$. Odd-index roots (such as $\\sqrt[3]{x}$) impose no sign restriction.',
          '**Logarithms and special functions:** $\\log_a u(x)$ requires $u(x) > 0$ (Section 1.6); inverse trigonometric functions will introduce their own domain limits later.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Solutions of $f(x) = 0$ are called the **zeros** or **roots** of $f$; geometrically, they are the $x$-intercepts of the graph.',
      },
      { type: 'heading', text: '2. The Vertical Line Test' },
      {
        type: 'paragraph',
        text: 'How can you tell from a graph whether it represents a function $y = f(x)$? By definition, each $x$-value may have at most one $y$-value. Therefore no vertical line can intersect the graph more than once; this is the **vertical line test**. For example, the unit circle $x^2 + y^2 = 1$ fails because the vertical line $x = 0$ meets it at both $(0, 1)$ and $(0, -1)$.',
      },
      { type: 'heading', text: '3. Algebraic Operations on Functions' },
      {
        type: 'paragraph',
        text: 'Given two machines accepting a common input $x$, we can add, subtract, multiply, or divide their outputs. For both machines to run simultaneously, the new domain must be the intersection $D_f \\cap D_g$ (and for quotients we additionally exclude zeros of the denominator).',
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
        caption: 'Sum, difference, product, quotient, and scalar multiple of functions',
      },
      { type: 'heading', text: '4. One-to-One, Onto, and the Horizontal Line Test' },
      {
        type: 'paragraph',
        text: 'Going forward from input to output is easy; going backward from output to input requires extra care. If two different inputs collapse onto the same output, you can no longer recover which input produced it.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Injective, Surjective, and Bijective Functions',
        body: [
          '**One-to-one (injective):** For all $x_1, x_2 \\in A$, $x_1 \\neq x_2 \\implies f(x_1) \\neq f(x_2)$ (equivalently, $f(x_1) = f(x_2) \\implies x_1 = x_2$).',
          '**Onto (surjective):** $f(A) = B$, meaning every element of the codomain is hit at least once.',
          '**Bijective:** A function that is both one-to-one and onto.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Geometrically, injectivity is checked with the **horizontal line test**: a function is one-to-one precisely when every horizontal line hits its graph at most once. Thus $f(x) = x^2$ fails on all of $\\mathbb{R}$ because $y = 4$ hits both $(-2, 4)$ and $(2, 4)$, yet the exact same formula becomes one-to-one when restricted to $[0, \\infty)$.',
      },
      { type: 'heading', text: '5. Composition: Chaining Machines Together' },
      {
        type: 'paragraph',
        text: 'Feeding the output of one function directly into another is called **composition**. In $(g \\circ f)(x) = g(f(x))$, read from right to left: $f$ acts first, and $g$ processes the result.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Composite Function and Its Domain',
        body: [
          'For $f: A \\to B$ and $g: B \\to C$, the composite $(g \\circ f): A \\to C$ is defined by $(g \\circ f)(x) = g(f(x))$.',
          'For $g(f(x))$ to be defined, $x$ must lie in $D_f$, and the intermediate output $f(x)$ must also land inside $D_g$:',
        ],
        latex: String.raw`D_{g \circ f} = \{x \in D_f : f(x) \in D_g\}`,
      },
      {
        type: 'paragraph',
        text: 'Putting on socks and then shoes is not the same as putting on shoes and then socks. Likewise, function composition is not commutative in general: $g \\circ f \\neq f \\circ g$. It is, however, always associative: $(h \\circ g) \\circ f = h \\circ (g \\circ f)$. The **identity function** $I_A(x) = x$ leaves every input unchanged and satisfies $f \\circ I_A = I_B \\circ f = f$.',
      },
      { type: 'heading', text: '6. Inverse Functions and the Socks-and-Shoes Rule' },
      {
        type: 'paragraph',
        text: 'To build an inverse machine that maps every output cleanly back to the exact input it came from, there must be no ambiguity (one-to-one) and no unreachable targets in the codomain (onto).',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Existence and Key Properties of the Inverse',
        body: [
          '$f: A \\to B$ has an inverse function $f^{-1}: B \\to A$ if and only if $f$ is bijective (both one-to-one and onto).',
          'It satisfies $f^{-1}(y) = x \\iff f(x) = y$, along with $(f^{-1} \\circ f)(x) = x$ for all $x \\in A$ and $(f \\circ f^{-1})(y) = y$ for all $y \\in B$.',
          'Since $(a, b)$ lies on $y = f(x)$ exactly when $(b, a)$ lies on $y = f^{-1}(x)$, their graphs are reflections of each other across the line $y = x$.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Why does the inverse of a composition reverse the order, $(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$? Use the socks ($f$) and shoes ($g$) analogy: in the morning you apply $f$ then $g$; at night you must undo $g$ first (take off shoes, $g^{-1}$) and only then undo $f$ (take off socks, $f^{-1}$). Algebraically:',
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
(f^{-1} \circ g^{-1}) \circ (g \circ f) &= f^{-1} \circ (g^{-1} \circ g) \circ f \\
&= f^{-1} \circ I_B \circ f = f^{-1} \circ f = I_A
\end{aligned}`,
        caption: 'Algebraic verification of the reversed order in (g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹',
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Common Notation Trap',
        body: [
          'Do not confuse the inverse function $f^{-1}(x)$ with the reciprocal $\\frac{1}{f(x)} = [f(x)]^{-1}$. One reverses the input-output mapping; the other takes the multiplicative inverse of a number.',
        ],
      },
      { type: 'heading', text: '7. Monotone Functions' },
      {
        type: 'paragraph',
        text: '**Monotonicity** tracks whether a graph steadily rises or falls as we move from left to right ($x_1 < x_2$) along an interval $I$.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Increasing and Decreasing Functions',
        body: [
          'For all $x_1, x_2 \\in I$ with $x_1 < x_2$:',
          'If $f(x_1) < f(x_2)$, $f$ is **strictly increasing** (nondecreasing if $f(x_1) \\le f(x_2)$).',
          'If $f(x_1) > f(x_2)$, $f$ is **strictly decreasing** (nonincreasing if $f(x_1) \\ge f(x_2)$).',
        ],
      },
      {
        type: 'paragraph',
        text: 'A strictly increasing or strictly decreasing function on $I$ is automatically one-to-one there, since two distinct inputs can never yield the same output. Moreover, the inverse of an increasing function is also increasing, and the inverse of a decreasing function is decreasing. Functions like $f(x) = x^2$ that decrease on $(-\\infty, 0]$ and increase on $[0, \\infty)$ are **piecewise monotone**.',
      },
      { type: 'heading', text: '8. Even and Odd Functions and Their Decomposition' },
      {
        type: 'paragraph',
        text: 'Before comparing $f(x)$ with $f(-x)$, the domain itself must be **symmetric** about $0$: whenever $x \\in A$, we must also have $-x \\in A$. Intervals such as $[0, \\infty)$ or $[-1, 3]$ fail this test, so functions defined on them are neither even nor odd.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Even and Odd Functions',
        body: [
          'Let $f: A \\to \\mathbb{R}$ be defined on a symmetric domain $A$:',
          'If $f(-x) = f(x)$ for all $x \\in A$, $f$ is **even** and its graph is symmetric about the $y$-axis.',
          'If $f(-x) = -f(x)$ for all $x \\in A$, $f$ is **odd** and its graph is symmetric about the origin.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Remarkably, every function on a symmetric domain splits uniquely into the sum of an even part and an odd part. Averaging $f(x)$ and $f(-x)$ produces a function unchanged by $x \\mapsto -x$; taking half their difference produces one that flips sign; adding them recovers $f(x)$ identically:',
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
f(x) &= \underbrace{\frac{f(x) + f(-x)}{2}}_{f_{\text{e}}(x) \text{ (even)}} + \underbrace{\frac{f(x) - f(-x)}{2}}_{f_{\text{o}}(x) \text{ (odd)}} \\
f_{\text{e}}(-x) &= \frac{f(-x) + f(x)}{2} = f_{\text{e}}(x), \qquad
f_{\text{o}}(-x) = \frac{f(-x) - f(x)}{2} = -f_{\text{o}}(x)
\end{aligned}`,
        caption: 'Even-odd decomposition of any function on a symmetric domain',
      },
      {
        type: 'paragraph',
        text: 'The zero function $f(x) = 0$ is the unique function that is simultaneously even and odd, because $0 = -0$.',
      },
      { type: 'heading', text: '9. Bounded and Periodic Functions' },
      {
        type: 'paragraph',
        text: 'A function is **bounded** if its entire graph stays trapped inside a horizontal strip between two constant lines $y = m$ and $y = M$.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Boundedness and Periodicity',
        body: [
          '**Bounded:** $f$ is bounded below if some $m \\in \\mathbb{R}$ satisfies $m \\le f(x)$ for all $x \\in A$, and bounded above if some $M \\in \\mathbb{R}$ satisfies $f(x) \\le M$. When both hold (equivalently, $|f(x)| \\le K$), $f$ is a **bounded function**.',
          '**Periodic:** If there exists $T > 0$ such that $x + T \\in A$ and $f(x + T) = f(x)$ for all $x \\in A$, then $f$ is **periodic** with period $T$. If a smallest positive period exists, it is called the **fundamental period**.',
        ],
      },
      {
        type: 'paragraph',
        text: 'For instance, $f(x) = x^2$ is bounded below by $0$ but unbounded above. Periodic functions repeat a single tile horizontally; Section 1.4 develops the fundamental periods of trigonometric functions and the fractional-part function $x - [\\![x]\\!]$ in detail.',
      },
      {
        type: 'table',
        headers: ['Property', 'Algebraic Condition', 'Geometric Meaning'],
        rows: [
          ['One-to-one', '$f(x_1) = f(x_2) \\implies x_1 = x_2$', 'Every horizontal line hits the graph at most once'],
          ['Even', '$f(-x) = f(x)$ (symmetric domain)', 'Symmetric about the $y$-axis'],
          ['Odd', '$f(-x) = -f(x)$ (symmetric domain)', 'Symmetric about the origin'],
          ['Strictly increasing', '$x_1 < x_2 \\implies f(x_1) < f(x_2)$', 'Graph rises steadily from left to right'],
          ['Bounded', '$|f(x)| \\le K$', 'Graph stays within the horizontal strip $[-K, K]$'],
          ['Periodic', '$f(x + T) = f(x)$ ($T > 0$)', 'Graph repeats every $T$ units horizontally'],
        ],
        caption: 'Summary of qualitative properties of functions',
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t1-ex1',
        title: 'Natural Domain of a Combined Radical and Rational Function',
        problem: String.raw`Find the natural domain of $f(x) = \sqrt{\frac{x - 1}{x + 2}} + \frac{1}{x - 3}$.`,
        steps: [
          String.raw`**Step 1 (List restrictions):** The expression under the square root must be nonnegative and neither denominator can vanish: $\frac{x - 1}{x + 2} \ge 0$, $x + 2 \neq 0$, and $x - 3 \neq 0$.`,
          String.raw`**Step 2 (Critical points):** The numerator vanishes at $x = 1$ (included due to $\ge$), and the denominator vanishes at $x = -2$ (excluded).`,
          String.raw`**Step 3 (Sign test):** At $x = -3$, $\frac{-4}{-1} = 4 > 0$ ($+$); at $x = 0$, $\frac{-1}{2} < 0$ ($-$); at $x = 2$, $\frac{1}{4} > 0$ ($+$).`,
          String.raw`**Step 4 (Intersect conditions):** The radical gives $(-\infty, -2) \cup [1, \infty)$. Removing $x = 3$ for the second term yields $(-\infty, -2) \cup [1, 3) \cup (3, \infty)$.`,
        ],
        finalAnswer: String.raw`$D_f = (-\infty, -2) \cup [1, 3) \cup (3, \infty)$`,
      },
      {
        id: 'ch1-t1-ex2',
        title: 'Domain and Range of a Semicircle-Type Function',
        problem: String.raw`Find the domain and range of $f(x) = 3 - \sqrt{4 - x^2}$.`,
        steps: [
          String.raw`**Step 1 (Domain):** Requiring $4 - x^2 \ge 0$ gives $x^2 \le 4$, so $-2 \le x \le 2$, i.e., $D_f = [-2, 2]$.`,
          String.raw`**Step 2 (Bound the radicand):** For $x \in [-2, 2]$, $0 \le x^2 \le 4$, so multiplying by $-1$ and adding $4$ yields $0 \le 4 - x^2 \le 4$.`,
          String.raw`**Step 3 (Apply root and shift):** Taking square roots preserves order: $0 \le \sqrt{4 - x^2} \le 2$. Negating and adding $3$ gives $-2 \le -\sqrt{4 - x^2} \le 0 \implies 1 \le 3 - \sqrt{4 - x^2} \le 3$.`,
          String.raw`**Step 4 (Verify endpoints are reached):** $f(0) = 3 - 2 = 1$ and $f(\pm 2) = 3 - 0 = 3$, so the entire closed interval $[1, 3]$ is attained.`,
        ],
        finalAnswer: String.raw`Domain $[-2, 2]$, range $[1, 3]$`,
      },
      {
        id: 'ch1-t1-ex3',
        title: 'Composition Domains and Non-Commutativity',
        problem: String.raw`For $f(x) = \frac{1}{x - 2}$ and $g(x) = \sqrt{x + 1}$, compute $(f \circ g)(x)$ and $(g \circ f)(x)$ along with their domains, confirming $f \circ g \neq g \circ f$.`,
        steps: [
          String.raw`**Step 1 (Individual domains):** $D_f = \mathbb{R} \setminus \{2\}$ and $D_g = [-1, \infty)$.`,
          String.raw`**Step 2 ($(f \circ g)(x)$ and domain):** $(f \circ g)(x) = f(\sqrt{x + 1}) = \frac{1}{\sqrt{x + 1} - 2}$. We need $x \ge -1$ and $\sqrt{x + 1} \neq 2 \implies x + 1 \neq 4 \implies x \neq 3$, so $D_{f \circ g} = [-1, 3) \cup (3, \infty)$.`,
          String.raw`**Step 3 ($(g \circ f)(x)$ and domain):** $(g \circ f)(x) = g\!\left(\frac{1}{x - 2}\right) = \sqrt{\frac{1}{x - 2} + 1} = \sqrt{\frac{x - 1}{x - 2}}$. We need $x \neq 2$ and $\frac{x - 1}{x - 2} \ge 0$, which from a sign chart gives $(-\infty, 1] \cup (2, \infty)$.`,
          String.raw`**Step 4 (Compare):** Both the formulas and the domains differ completely, so $f \circ g \neq g \circ f$.`,
        ],
        finalAnswer: String.raw`$(f \circ g)(x) = \frac{1}{\sqrt{x+1}-2}$ on $[-1, 3) \cup (3, \infty)$; $(g \circ f)(x) = \sqrt{\frac{x-1}{x-2}}$ on $(-\infty, 1] \cup (2, \infty)$`,
      },
      {
        id: 'ch1-t1-ex4',
        title: 'Bijectivity and Inverse of a Fractional Linear Function',
        problem: String.raw`Show that $f: \mathbb{R} \setminus \{3\} \to \mathbb{R} \setminus \{2\}$, $f(x) = \frac{2x + 1}{x - 3}$, is bijective, find $f^{-1}$, and verify $(f \circ f^{-1})(y) = y$.`,
        steps: [
          String.raw`**Step 1 (One-to-one):** Assume $f(x_1) = f(x_2)$, so $\frac{2x_1 + 1}{x_1 - 3} = \frac{2x_2 + 1}{x_2 - 3}$. Cross-multiplying gives $2x_1x_2 - 6x_1 + x_2 - 3 = 2x_1x_2 - 6x_2 + x_1 - 3 \implies -7x_1 = -7x_2 \implies x_1 = x_2$.`,
          String.raw`**Step 2 (Solve for $x$):** For any $y \neq 2$, $y = \frac{2x + 1}{x - 3} \implies yx - 3y = 2x + 1 \implies x(y - 2) = 3y + 1 \implies x = \frac{3y + 1}{y - 2}$.`,
          String.raw`**Step 3 (Verify $x$ lies in the domain):** Could $x = 3$? Setting $\frac{3y + 1}{y - 2} = 3$ gives $3y + 1 = 3y - 6 \implies 1 = -6$, impossible. Thus every $y \neq 2$ has a preimage $x \neq 3$, so $f$ is onto and $f^{-1}(x) = \frac{3x + 1}{x - 2}$.`,
          String.raw`**Step 4 (Check composition):** $f(f^{-1}(y)) = \frac{2 \cdot \frac{3y+1}{y-2} + 1}{\frac{3y+1}{y-2} - 3} = \frac{6y + 2 + y - 2}{3y + 1 - 3y + 6} = \frac{7y}{7} = y$.`,
        ],
        finalAnswer: String.raw`$f^{-1}: \mathbb{R} \setminus \{2\} \to \mathbb{R} \setminus \{3\}$, $f^{-1}(x) = \frac{3x + 1}{x - 2}$`,
      },
      {
        id: 'ch1-t1-ex5',
        title: 'Decomposing a Function into Even and Odd Parts',
        problem: String.raw`Write $f(x) = \frac{x}{x^2 - x + 1}$ as the sum of an even function and an odd function.`,
        steps: [
          String.raw`**Step 1 (Symmetric domain):** The denominator has discriminant $\Delta = (-1)^2 - 4(1)(1) = -3 < 0$, so it never vanishes. Thus $D_f = \mathbb{R}$, which is symmetric about $0$.`,
          String.raw`**Step 2 (Compute $f(-x)$ and common denominator):** $f(-x) = \frac{-x}{x^2 + x + 1}$. Notice $(x^2 - x + 1)(x^2 + x + 1) = (x^2 + 1)^2 - x^2 = x^4 + x^2 + 1$.`,
          String.raw`**Step 3 (Even part):** $f_{\text{e}}(x) = \frac{f(x) + f(-x)}{2} = \frac{1}{2} \cdot \frac{x(x^2 + x + 1) - x(x^2 - x + 1)}{x^4 + x^2 + 1} = \frac{1}{2} \cdot \frac{2x^2}{x^4 + x^2 + 1} = \frac{x^2}{x^4 + x^2 + 1}$.`,
          String.raw`**Step 4 (Odd part and check):** $f_{\text{o}}(x) = \frac{f(x) - f(-x)}{2} = \frac{1}{2} \cdot \frac{x(x^2 + x + 1) + x(x^2 - x + 1)}{x^4 + x^2 + 1} = \frac{1}{2} \cdot \frac{2x^3 + 2x}{x^4 + x^2 + 1} = \frac{x^3 + x}{x^4 + x^2 + 1}$. Indeed $f_{\text{e}}(-x) = f_{\text{e}}(x)$, $f_{\text{o}}(-x) = -f_{\text{o}}(x)$, and their sum simplifies back to $f(x)$.`,
        ],
        finalAnswer: String.raw`$f(x) = \underbrace{\frac{x^2}{x^4 + x^2 + 1}}_{\text{even}} + \underbrace{\frac{x^3 + x}{x^4 + x^2 + 1}}_{\text{odd}}$`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t1-q1',
        difficulty: 'Temel',
        prompt: String.raw`Find the natural domain of $f(x) = \frac{\sqrt{5 - x}}{x^2 - 4}$.`,
        hint: String.raw`Keep the radicand nonnegative and remove the two zeros of the denominator.`,
        answer: String.raw`$(-\infty, -2) \cup (-2, 2) \cup (2, 5]$`,
        steps: [
          String.raw`For the square root to be real, $5 - x \ge 0 \implies x \le 5$.`,
          String.raw`For the denominator to be nonzero, $x^2 - 4 \neq 0 \implies x \neq -2$ and $x \neq 2$.`,
          String.raw`Removing $\{-2, 2\}$ from $(-\infty, 5]$ gives $(-\infty, -2) \cup (-2, 2) \cup (2, 5]$.`,
        ],
      },
      {
        id: 'ch1-t1-q2',
        difficulty: 'Temel',
        prompt: String.raw`Given $f(2x - 1) = 4x + 5$, find the formula for $f(x)$ and the value $f(3)$.`,
        hint: String.raw`Substitute $u = 2x - 1$ and express $x$ in terms of $u$.`,
        answer: String.raw`$f(x) = 2x + 7$, $f(3) = 13$`,
        steps: [
          String.raw`Let $u = 2x - 1$, so $x = \frac{u + 1}{2}$.`,
          String.raw`Substitute into the right side: $f(u) = 4 \cdot \frac{u + 1}{2} + 5 = 2(u + 1) + 5 = 2u + 7$.`,
          String.raw`Renaming the dummy variable gives $f(x) = 2x + 7$ and $f(3) = 13$. Check: $f(2x - 1) = 2(2x - 1) + 7 = 4x + 5$.`,
        ],
      },
      {
        id: 'ch1-t1-q3',
        difficulty: 'Orta',
        prompt: String.raw`Show that $f: [3, \infty) \to \mathbb{R}$, $f(x) = x^2 - 6x + 5$, is strictly increasing and find $f^{-1}(x)$ along with its domain and range.`,
        hint: String.raw`Complete the square first: $(x - 3)^2 - 4$.`,
        answer: String.raw`$f^{-1}(x) = 3 + \sqrt{x + 4}$, domain $[-4, \infty)$, range $[3, \infty)$`,
        steps: [
          String.raw`Completing the square gives $f(x) = (x - 3)^2 - 4$.`,
          String.raw`Take $3 \le x_1 < x_2$. Then $0 \le x_1 - 3 < x_2 - 3$, so squaring gives $(x_1 - 3)^2 < (x_2 - 3)^2$ and thus $f(x_1) < f(x_2)$. Hence $f$ is strictly increasing and one-to-one.`,
          String.raw`Since $(x - 3)^2 \ge 0$ for $x \ge 3$, the range of $f$ is $[-4, \infty)$.`,
          String.raw`Solving $y = (x - 3)^2 - 4$ gives $(x - 3)^2 = y + 4$. Because $x \ge 3$, we choose the positive root $x - 3 = \sqrt{y + 4} \implies x = 3 + \sqrt{y + 4}$.`,
          String.raw`Therefore $f^{-1}: [-4, \infty) \to [3, \infty)$ is $f^{-1}(x) = 3 + \sqrt{x + 4}$.`,
        ],
      },
      {
        id: 'ch1-t1-q4',
        difficulty: 'Orta',
        prompt: String.raw`Classify $g(x) = \frac{x^3}{x^2 + 4}$, $h(x) = x^4 - 3x^2 + 2$, and $k(x) = x^2$ on $[-1, 2]$ as even, odd, or neither, justifying each answer.`,
        hint: String.raw`Always check whether the domain is symmetric about $0$ before testing the formula.`,
        answer: String.raw`$g$ odd, $h$ even, $k$ neither`,
        steps: [
          String.raw`$D_g = \mathbb{R}$ is symmetric, and $g(-x) = \frac{(-x)^3}{(-x)^2 + 4} = -g(x)$, so $g$ is odd.`,
          String.raw`$D_h = \mathbb{R}$ is symmetric, and $h(-x) = x^4 - 3x^2 + 2 = h(x)$, so $h$ is even.`,
          String.raw`Although the formula $x^2$ looks even, the domain $[-1, 2]$ is not symmetric ($2 \in D_k$ but $-2 \notin D_k$), so $k$ is neither even nor odd.`,
        ],
      },
      {
        id: 'ch1-t1-q5',
        difficulty: 'İleri',
        prompt: String.raw`Let $f$ be positive and strictly increasing on an interval $I$. Prove that $g(x) = \frac{1}{f(x)}$ is strictly decreasing on $I$. Also determine whether $p(x) = \frac{x^2}{x^2 + 1}$ is bounded on $\mathbb{R}$.`,
        hint: String.raw`Divide $0 < f(x_1) < f(x_2)$ by $f(x_1)f(x_2)$, and rewrite $p(x) = 1 - \frac{1}{x^2 + 1}$.`,
        answer: String.raw`$g$ is strictly decreasing; $p$ is bounded with $0 \le p(x) < 1$`,
        steps: [
          String.raw`For any $x_1, x_2 \in I$ with $x_1 < x_2$, positivity and strict increase give $0 < f(x_1) < f(x_2)$.`,
          String.raw`Dividing both sides by the positive product $f(x_1)f(x_2)$ preserves the inequality: $\frac{1}{f(x_2)} < \frac{1}{f(x_1)}$, i.e., $g(x_1) > g(x_2)$. Thus $g$ is strictly decreasing on $I$.`,
          String.raw`Rewrite $p(x) = \frac{x^2 + 1 - 1}{x^2 + 1} = 1 - \frac{1}{x^2 + 1}$. For all $x \in \mathbb{R}$, $x^2 \ge 0 \implies x^2 + 1 \ge 1 \implies 0 < \frac{1}{x^2 + 1} \le 1$.`,
          String.raw`Hence $-1 \le -\frac{1}{x^2 + 1} < 0 \implies 0 \le p(x) < 1$. Therefore $p$ is bounded (below by $0$, attained at $x = 0$, and above by $1$, never attained).`,
        ],
      },
    ],
  },

  {
    id: 'ch1-t2',
    chapterId: 'ch1',
    number: '1.2',
    title: 'Special Functions',
    shortSummary:
      'Piecewise, absolute value, signum (sgn), and greatest-integer (floor) functions and graphs.',
    pdfPages: 'Book pp. 45–49',
    blocks: [
      { type: 'heading', text: '1. Power, Polynomial, Rational, and Restricted Functions' },
      {
        type: 'paragraph',
        text: 'Most calculus models are built from a few basic families. For $n \\in \\mathbb{N}$, $f(x) = x^n$ is a **power function**: even $n$ gives an even function symmetric about the $y$-axis, while odd $n$ gives an odd function symmetric about the origin. Note how the hierarchy flips at $|x| = 1$: for $|x| < 1$, higher powers sit closer to zero ($x^4 < x^2$), whereas for $|x| > 1$, higher powers grow much faster ($x^4 > x^2$).',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Polynomials, Rational Functions, and Restrictions',
        body: [
          '**Polynomial function:** For $n \\in \\mathbb{N}$ and $a_n \\neq 0$, $p(x) = a_n x^n + a_{n-1}x^{n-1} + \\dots + a_1 x + a_0$ is a polynomial of degree $n$ defined on $\\mathbb{R}$. If $r$ is a root of multiplicity $m$, then $p(x) = (x - r)^m q(x)$ with $q(r) \\neq 0$.',
          '**Rational function:** A quotient $f(x) = \\frac{p(x)}{q(x)}$ of two polynomials ($q \\neq 0$), defined on $\\mathbb{R} \\setminus \\{x : q(x) = 0\\}$. Every polynomial is a rational function with denominator $1$.',
          '**Restriction:** Given $f: A \\to B$ and $E \\subseteq A$, the function $f|_E: E \\to B$ defined by $f|_E(x) = f(x)$ keeps the same rule on a smaller domain.',
        ],
      },
      { type: 'heading', text: '2. Piecewise Functions' },
      {
        type: 'paragraph',
        text: 'Many real-world rules—tax brackets, shipping rates, braking laws—switch formulas across different regimes. A function defined by separate formulas on disjoint subintervals is a **piecewise function**. The boundary points separating regimes are called transition or critical points; to evaluate $f(x)$, always locate the subinterval containing $x$ first.',
      },
      {
        type: 'formula',
        latex: String.raw`f(x) = \begin{cases}
x + 2, & x < 0 \\
x^2, & 0 \le x < 2 \\
3, & x \ge 2
\end{cases}`,
        caption: 'Example of a piecewise function with three regimes',
      },
      { type: 'heading', text: '3. Absolute Value Function: Distance Intuition' },
      {
        type: 'paragraph',
        text: '$|x|$ measures the distance from $x$ to $0$ on the real line, so it is never negative. More generally, $|f(x)|$ strips away the sign of $f$ and preserves only its magnitude.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Absolute Value of a Function',
        body: [
          'For $f: A \\subseteq \\mathbb{R} \\to \\mathbb{R}$, the absolute value function $|f|: A \\to \\mathbb{R}$ is defined by:',
        ],
        latex: String.raw`|f|(x) = |f(x)| = \begin{cases}
f(x), & f(x) \ge 0 \\
-f(x), & f(x) < 0
\end{cases}`,
      },
      {
        type: 'paragraph',
        text: 'The graph of $y = |x|$ forms a sharp V-shaped corner at $x = 0$. To rewrite sums or differences of several absolute values in piecewise form, mark every root where an inside expression vanishes, split the real line into intervals, and remove each pair of bars according to its sign on that interval.',
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Geometric Shortcut: Sum of Two Distances',
        body: [
          '$f(x) = |x - a| + |x - b|$ ($a < b$) is the total distance from $x$ to $a$ and to $b$. Anywhere inside $[a, b]$, that sum equals the constant minimum value $|b - a|$; outside $[a, b]$, it grows linearly with slope $\\pm 2$.',
        ],
      },
      { type: 'heading', text: '4. Signum Function (sgn): Keeping Only the Sign' },
      {
        type: 'paragraph',
        text: 'Sometimes you do not care how big a quantity is—only whether it is positive, negative, or zero. The **signum function** compresses any real number into $+1$, $0$, or $-1$.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Signum Function',
        body: [
          'For $f: A \\subseteq \\mathbb{R} \\to \\mathbb{R}$, the signum function $\\operatorname{sgn} f$ is defined by:',
          'Since $\\frac{|f(x)|}{f(x)} = 1$ when $f(x) > 0$ and $-1$ when $f(x) < 0$, the two definitions match. Moreover, $f(x) = |f(x)| \\cdot \\operatorname{sgn}(f(x))$ holds everywhere.',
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
        text: 'To express $\\operatorname{sgn}(f(x))$ piecewise, build a sign chart using the zeros and any undefined points of $f$. Remember: wherever $f(x)$ itself is undefined, $\\operatorname{sgn}(f(x))$ is also undefined—never assign it $0$ there.',
      },
      { type: 'heading', text: '5. Greatest-Integer (Floor) Function and Fractional Part' },
      {
        type: 'paragraph',
        text: 'Stand at $x$ on the number line and walk left until you hit the first integer (staying put if $x$ is already an integer). That integer is the **greatest-integer (floor) function** $[\\![x]\\!]$: it always rounds toward $-\\infty$.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Greatest-Integer (Floor) Function',
        body: [
          'For any $x \\in \\mathbb{R}$, $[\\![x]\\!]$ (also written $\\lfloor x \\rfloor$) is the greatest integer less than or equal to $x$.',
          'For any integer $p \\in \\mathbb{Z}$, it is characterized by:',
        ],
        latex: String.raw`[\![x]\!] = p \iff p \le x < p + 1 \quad (p \in \mathbb{Z})`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'The Negative-Number Rounding Trap',
        body: [
          'Dropping the decimal part only works for nonnegative numbers. While $[\\![2.7]\\!] = 2$, the value $[\\![-2.7]\\!]$ is **$-3$**, not $-2$, because $-3 \\le -2.7 < -2$ ($-2$ is greater than $-2.7$).',
        ],
      },
      {
        type: 'paragraph',
        text: 'The graph of $[\\![x]\\!]$ looks like a staircase jumping up by $1$ at every integer, with a filled dot on the left endpoint and an open circle on the right endpoint of each step $[p, p + 1)$. Key properties include:',
      },
      {
        type: 'list',
        items: [
          '**Bounding inequality:** For all $x \\in \\mathbb{R}$, $[\\![x]\\!] \\le x < [\\![x]\\!] + 1$ (equivalently, $x - 1 < [\\![x]\\!] \\le x$).',
          '**Integer shift:** For all $x \\in \\mathbb{R}$ and $m \\in \\mathbb{Z}$, $[\\![x + m]\\!] = [\\![x]\\!] + m$.',
          '**Fractional part:** $f(x) = x - [\\![x]\\!]$ takes values in $[0, 1)$ and satisfies $f(x + 1) = f(x)$, producing a sawtooth graph with fundamental period $1$.',
          '**Warning:** $[\\![x + y]\\!]$ does not generally equal $[\\![x]\\!] + [\\![y]\\!]$; for example, $[\\![0.6 + 0.7]\\!] = 1$ whereas $[\\![0.6]\\!] + [\\![0.7]\\!] = 0$.',
        ],
      },
      {
        type: 'diagram',
        diagramId: 'special-functions',
        caption: 'Three core special functions: absolute value |x|, signum sgn(x), and floor [[x]]',
      },
      {
        type: 'table',
        headers: ['Function', 'Domain', 'Range', 'Graph Feature / Key Point'],
        rows: [
          ['$f(x) = |x|$', '$\\mathbb{R}$', '$[0, \\infty)$', 'Sharp corner at $x = 0$, even'],
          ['$f(x) = \\operatorname{sgn}(x)$', '$\\mathbb{R}$', '$\\{-1, 0, 1\\}$', 'Jump at $x = 0$, odd'],
          ['$f(x) = [\\![x]\\!]$', '$\\mathbb{R}$', '$\\mathbb{Z}$', 'Unit step jumps at every integer'],
          ['$f(x) = x - [\\![x]\\!]$', '$\\mathbb{R}$', '$[0, 1)$', 'Period $1$, sawtooth wave'],
        ],
        caption: 'Comparison of the special functions in Section 1.2',
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t2-ex1',
        title: 'Polynomial Root Multiplicity and Rational Function Domain',
        problem: String.raw`Find the real roots and multiplicities of $p(x) = x^5 - 2x^4 + x^3$, and determine the natural domain of $r(x) = \frac{x + 2}{x^3 - 3x^2 - 4x}$.`,
        steps: [
          String.raw`**Step 1 (Factor $p(x)$):** Pull out the common factor $x^3$: $p(x) = x^3(x^2 - 2x + 1) = x^3(x - 1)^2$.`,
          String.raw`**Step 2 (Roots and multiplicities):** $x = 0$ is a root of multiplicity $3$ and $x = 1$ is a root of multiplicity $2$ ($3 + 2 = 5$).`,
          String.raw`**Step 3 (Factor denominator of $r$):** $x^3 - 3x^2 - 4x = x(x^2 - 3x - 4) = x(x + 1)(x - 4) = 0 \implies x \in \{-1, 0, 4\}$.`,
          String.raw`**Step 4 (Domain):** Excluding these three zeros gives $D_r = \mathbb{R} \setminus \{-1, 0, 4\}$.`,
        ],
        finalAnswer: String.raw`Roots of $p$: $0$ (mult. $3$) and $1$ (mult. $2$); $D_r = \mathbb{R} \setminus \{-1, 0, 4\}$`,
      },
      {
        id: 'ch1-t2-ex2',
        title: 'Piecewise Form and Minimum of a Sum of Absolute Values',
        problem: String.raw`Write $f(x) = |x - 1| + |x + 2|$ as a piecewise function, and find its minimum value and range.`,
        steps: [
          String.raw`**Step 1 (Critical points):** Setting each inside expression to zero gives $x = -2$ and $x = 1$, partitioning $\mathbb{R}$ into $(-\infty, -2)$, $[-2, 1)$, and $[1, \infty)$.`,
          String.raw`**Step 2 ($x < -2$):** Both expressions are negative: $f(x) = -(x - 1) - (x + 2) = -2x - 1$.`,
          String.raw`**Step 3 ($-2 \le x < 1$):** $x - 1 < 0$ and $x + 2 \ge 0$: $f(x) = -(x - 1) + (x + 2) = 3$.`,
          String.raw`**Step 4 ($x \ge 1$ and continuity check):** Both expressions are nonnegative: $f(x) = (x - 1) + (x + 2) = 2x + 1$. Check transitions: $-2(-2) - 1 = 3$ and $2(1) + 1 = 3$.`,
          String.raw`**Step 5 (Minimum and range):** The value stays flat at $3 = |1 - (-2)|$ on $[-2, 1]$ and rises above $3$ outside it, so the minimum is $3$ and the range is $[3, \infty)$.`,
        ],
        finalAnswer: String.raw`$-2x - 1$ ($x < -2$), $3$ ($-2 \le x < 1$), $2x + 1$ ($x \ge 1$); min $= 3$, range $[3, \infty)$`,
      },
      {
        id: 'ch1-t2-ex3',
        title: 'Signum of a Quadratic Expression',
        problem: String.raw`Use a sign chart to write $f(x) = \operatorname{sgn}(x^2 - x - 6)$ in piecewise form.`,
        steps: [
          String.raw`**Step 1 (Find zeros):** $x^2 - x - 6 = (x - 3)(x + 2) = 0 \implies x = -2, 3$.`,
          String.raw`**Step 2 (Sign chart):** Because the leading coefficient is positive, the quadratic is positive for $x < -2$ or $x > 3$ and negative for $-2 < x < 3$ (check $x = 0$: $-6 < 0$).`,
          String.raw`**Step 3 (Piecewise formula):** Replace positive regions by $1$, zeros by $0$, and negative regions by $-1$.`,
        ],
        finalAnswer: String.raw`$\operatorname{sgn}(x^2 - x - 6) = \begin{cases} 1, & x < -2 \text{ or } x > 3 \\ 0, & x = -2 \text{ or } x = 3 \\ -1, & -2 < x < 3 \end{cases}$`,
      },
      {
        id: 'ch1-t2-ex4',
        title: 'Scaled Floor Function and a Floor Domain Problem',
        problem: String.raw`Express $f(x) = [\![2x]\!]$ piecewise on $[-1, 1]$, and find the natural domain of $g(x) = \frac{\sqrt{2 - [\![x]\!]}}{[\![x]\!] + 1}$.`,
        steps: [
          String.raw`**Step 1 (Subintervals for $[\![2x]\!]$):** $2x$ hits integers at multiples of $\frac{1}{2}$: $x = -1, -\frac{1}{2}, 0, \frac{1}{2}, 1$.`,
          String.raw`**Step 2 (Values on each piece):** $-1 \le x < -\frac{1}{2} \implies -2 \le 2x < -1 \implies -2$; $-\frac{1}{2} \le x < 0 \implies -1$; $0 \le x < \frac{1}{2} \implies 0$; $\frac{1}{2} \le x < 1 \implies 1$; and $x = 1 \implies [\![2]\!] = 2$.`,
          String.raw`**Step 3 (Radical restriction for $g$):** $2 - [\![x]\!] \ge 0 \implies [\![x]\!] \le 2 \implies x < 3$ (check: $x = 2.99 \implies [\![x]\!] = 2$, valid; $x = 3 \implies [\![3]\!] = 3$, invalid).`,
          String.raw`**Step 4 (Denominator restriction for $g$):** $[\![x]\!] \neq -1 \implies x \notin [-1, 0)$. Combining gives $D_g = (-\infty, -1) \cup [0, 3)$.`,
        ],
        finalAnswer: String.raw`$f$ has step width $1/2$ from $-2$ to $2$; $D_g = (-\infty, -1) \cup [0, 3)$`,
      },
      {
        id: 'ch1-t2-ex5',
        title: 'Fractional Part and Composition with x²: [[x²]]',
        problem: String.raw`Compare $f(2.7)$ and $f(-1.3)$ for the fractional part $f(x) = x - [\![x]\!]$, and write $h(x) = [\![x^2]\!]$ piecewise on $[0, 2]$.`,
        steps: [
          String.raw`**Step 1 (Fractional part):** $f(2.7) = 2.7 - 2 = 0.7$. Because $[\![-1.3]\!] = -2$, we get $f(-1.3) = -1.3 - (-2) = 0.7$. They match because $2.7 - (-1.3) = 4 \in \mathbb{Z}$.`,
          String.raw`**Step 2 (Jump points of $[\![x^2]\!]$):** On $[0, 2]$, $x^2$ ranges over $[0, 4]$ and crosses integers at $x = 0, 1, \sqrt{2}, \sqrt{3}, 2$.`,
          String.raw`**Step 3 (Piecewise form):** $0$ on $[0, 1)$, $1$ on $[1, \sqrt{2})$, $2$ on $[\sqrt{2}, \sqrt{3})$, $3$ on $[\sqrt{3}, 2)$, and $4$ at $x = 2$.`,
          String.raw`**Step 4 (Insight):** As $x$ grows, $x^2$ climbs faster, so each step becomes narrower than the last.`,
        ],
        finalAnswer: String.raw`$f(2.7) = f(-1.3) = 0.7$; $h(x) = 0, 1, 2, 3, 4$ on $[0,1), [1,\sqrt{2}), [\sqrt{2},\sqrt{3}), [\sqrt{3},2), \{2\}$`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t2-q1',
        difficulty: 'Temel',
        prompt: String.raw`Evaluate $[\![3.9]\!]$, $[\![-3.1]\!]$, $[\![-5]\!]$, $\operatorname{sgn}(-0.01)$, and $\operatorname{sgn}(0)$.`,
        hint: String.raw`For negative non-integers, floor rounds left toward the smaller integer.`,
        answer: String.raw`$3$, $-4$, $-5$, $-1$, $0$`,
        steps: [
          String.raw`$3 \le 3.9 < 4 \implies [\![3.9]\!] = 3$.`,
          String.raw`$-4 \le -3.1 < -3 \implies [\![-3.1]\!] = -4$.`,
          String.raw`$-5$ is already an integer, so $[\![-5]\!] = -5$.`,
          String.raw`Since $-0.01 < 0$, $\operatorname{sgn}(-0.01) = -1$, and by definition $\operatorname{sgn}(0) = 0$.`,
        ],
      },
      {
        id: 'ch1-t2-q2',
        difficulty: 'Temel',
        prompt: String.raw`Find the natural domain of $f(x) = \frac{1}{\sqrt{3 - |x - 1|}}$.`,
        hint: String.raw`Because the square root is in the denominator, the radicand must be strictly positive.`,
        answer: String.raw`$(-2, 4)$`,
        steps: [
          String.raw`Require $3 - |x - 1| > 0 \implies |x - 1| < 3$.`,
          String.raw`Unpack the absolute value inequality: $-3 < x - 1 < 3$.`,
          String.raw`Add $1$ to all sides: $-2 < x < 4$, so $D_f = (-2, 4)$.`,
        ],
      },
      {
        id: 'ch1-t2-q3',
        difficulty: 'Orta',
        prompt: String.raw`Write $f(x) = 2|x - 1| - |x + 1|$ in piecewise form and evaluate $f(-2)$, $f(0)$, and $f(3)$.`,
        hint: String.raw`The critical points are $x = -1$ and $x = 1$.`,
        answer: String.raw`$-x + 3$ ($x < -1$), $-3x + 1$ ($-1 \le x < 1$), $x - 3$ ($x \ge 1$); $f(-2) = 5$, $f(0) = 1$, $f(3) = 0$`,
        steps: [
          String.raw`For $x < -1$: $f(x) = -2(x - 1) - (-(x + 1)) = -2x + 2 + x + 1 = -x + 3$.`,
          String.raw`For $-1 \le x < 1$: $f(x) = -2(x - 1) - (x + 1) = -3x + 1$.`,
          String.raw`For $x \ge 1$: $f(x) = 2(x - 1) - (x + 1) = x - 3$.`,
          String.raw`Transitions match ($4$ at $x = -1$, $-2$ at $x = 1$). Evaluating gives $f(-2) = 5$, $f(0) = 1$, $f(3) = 0$.`,
        ],
      },
      {
        id: 'ch1-t2-q4',
        difficulty: 'Orta',
        prompt: String.raw`Find the natural domain of $f(x) = \sqrt{[\![x]\!]^2 - 1}$.`,
        hint: String.raw`Since $[\![x]\!]$ is an integer, which single integer has square less than $1$?`,
        answer: String.raw`$(-\infty, 0) \cup [1, \infty) = \mathbb{R} \setminus [0, 1)$`,
        steps: [
          String.raw`We need $[\![x]\!]^2 - 1 \ge 0 \implies [\![x]\!]^2 \ge 1$.`,
          String.raw`Because $[\![x]\!] \in \mathbb{Z}$, this holds if and only if $[\![x]\!] \neq 0$.`,
          String.raw`Since $[\![x]\!] = 0 \iff 0 \le x < 1$, excluding $[0, 1)$ yields $D_f = \mathbb{R} \setminus [0, 1)$.`,
        ],
      },
      {
        id: 'ch1-t2-q5',
        difficulty: 'İleri',
        prompt: String.raw`Write $f(x) = \operatorname{sgn}\!\left(\frac{x + 1}{x - 2}\right)$ piecewise (stating its domain), and solve the equation $[\![2x - 1]\!] = 3$.`,
        hint: String.raw`Exclude $x = 2$ from the domain; use $p \le u < p + 1$ for the floor equation.`,
        answer: String.raw`$D_f = \mathbb{R} \setminus \{2\}$, $+1$ ($x < -1$ or $x > 2$), $0$ ($x = -1$), $-1$ ($-1 < x < 2$); solution $[2, 5/2)$`,
        steps: [
          String.raw`At $x = 2$ the fraction is undefined, so $D_f = \mathbb{R} \setminus \{2\}$. The numerator vanishes at $x = -1$.`,
          String.raw`Sign chart: positive on $(-\infty, -1) \cup (2, \infty)$, negative on $(-1, 2)$. Thus $f(x) = 1$ ($x < -1$ or $x > 2$), $0$ ($x = -1$), and $-1$ ($-1 < x < 2$).`,
          String.raw`$[\![2x - 1]\!] = 3 \iff 3 \le 2x - 1 < 4$.`,
          String.raw`Add $1$ and divide by $2$: $4 \le 2x < 5 \implies 2 \le x < \frac{5}{2}$, giving $[2, 5/2)$.`,
        ],
      },
    ],
  },

  {
    id: 'ch1-t3',
    chapterId: 'ch1',
    number: '1.3',
    title: 'Practical Graph Transformations',
    shortSummary: 'Translations, reflections, scaling, and folding rules for |f(x)| and f(|x|).',
    pdfPages: 'Book pp. 50–52',
    blocks: [
      { type: 'heading', text: '1. The Core Idea: Tracking a Point' },
      {
        type: 'paragraph',
        text: 'Plotting every new function from a blank table of values is slow and error-prone. Once you know a parent curve $y = f(x)$, you can sketch its entire family instantly by tracking where a single representative point $A(a, b)$ moves. Thinking in terms of point motion replaces rote memorization with immediate geometry.',
      },
      { type: 'heading', text: '2. Translations: Why Does y = f(x - p) Shift Right?' },
      {
        type: 'paragraph',
        text: 'Almost everyone pauses here at first: a minus sign feels like "left", so why does $y = f(x - 3)$ shift $3$ units **right**? Look at it from the machine\'s perspective. Suppose $A(a, b)$ lies on $y = f(x)$, meaning $f(a) = b$. To get that same output $b$ from the new curve $y = f(x - p)$, the input inside the parentheses must still equal $a$:',
      },
      {
        type: 'formula',
        latex: String.raw`x - p = a \implies x = a + p \quad \Longrightarrow \quad A(a, b) \longmapsto B(a + p, b)`,
        caption: 'Input compensation explains why horizontal shifts feel opposite',
      },
      {
        type: 'paragraph',
        text: 'Because the formula subtracts $p$ before calling $f$, you have to **add** $p$ to $x$ to compensate. Thus $y = f(x - p)$ shifts right for $p > 0$, while $y = f(x + p) = f(x - (-p))$ shifts left. Vertical shifts act directly on the output: $y = f(x) + k$ moves $A(a, b)$ to $B(a, b + k)$ (up for $k > 0$, down for $k < 0$).',
      },
      { type: 'heading', text: '3. Reflections and Symmetry About x = p' },
      {
        type: 'paragraph',
        text: 'A minus sign outside flips the output; a minus sign inside flips the input:',
      },
      {
        type: 'list',
        items: [
          '**Reflection across the $x$-axis ($y = -f(x)$):** $(a, b) \\mapsto (a, -b)$. The graph turns upside down.',
          '**Reflection across the $y$-axis ($y = f(-x)$):** $(a, b) \\mapsto (-a, b)$. The graph flips left-to-right.',
          '**Reflection across the line $x = p$ ($y = f(2p - x)$):** If $(a, b)$ lies on $f$, plugging $x = 2p - a$ gives $f(2p - (2p - a)) = f(a) = b$, so $(2p - a, b)$ lies on the new graph. Because the midpoint of $a$ and $2p - a$ is $\\frac{a + (2p - a)}{2} = p$, the two curves are mirror images across the vertical line **$x = p$**.',
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Special Case: y = f(-x)',
        body: [
          'Setting $p = 0$ in $y = f(2p - x)$ recovers $y = f(-x)$, showing that $y$-axis reflection is simply reflection across $x = 0$. For $y = f(6 - x)$, match $2p = 6 \\implies p = 3$ and reflect across $x = 3$.',
        ],
      },
      { type: 'heading', text: '4. Scaling (Stretching and Compressing)' },
      {
        type: 'paragraph',
        text: 'Multiplying the output by $c > 0$ scales vertically: $y = c\\,f(x)$ maps $(a, b) \\mapsto (a, cb)$, stretching for $c > 1$ and compressing for $0 < c < 1$. If $c < 0$, scale by $|c|$ and also reflect across the $x$-axis.',
      },
      {
        type: 'paragraph',
        text: 'Multiplying the input triggers the same compensation effect as horizontal shifts: in $y = f(cx)$ ($c > 0$), matching $cx = a$ requires $x = \\frac{a}{c}$, mapping $(a, b) \\mapsto (a/c, b)$. So $c > 1$ **compresses** the graph horizontally by a factor of $c$, while $0 < c < 1$ widens it.',
      },
      { type: 'heading', text: '5. Absolute Value Folding: |f(x)|, f(|x|), and |f(|x|)|' },
      {
        type: 'paragraph',
        text: 'Absolute values create three practical graph transformations that are easy to keep straight when you distinguish output folding from input mirroring:',
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Absolute Value Graph Rules',
        body: [
          '**$y = |f(x)|$ (fold the output):** Keep every portion on or above the $x$-axis ($f(x) \\ge 0$); reflect every portion below the $x$-axis ($f(x) < 0$) upward across the $x$-axis.',
          '**$y = f(|x|)$ (mirror the input):** Because $f(|-x|) = f(|x|)$, the result is always even. Discard everything to the left of the $y$-axis, keep $x \\ge 0$, and mirror that right half across the $y$-axis.',
          '**$y = |f(|x|)|$ (mirror first, then fold):** Order matters. First sketch $y = f(|x|)$, then fold any negative portions upward across the $x$-axis.',
        ],
      },
      {
        type: 'diagram',
        diagramId: 'graph-transforms',
        caption: 'Effect of translations, reflections, scaling, and absolute value folding on a parent curve',
      },
      {
        type: 'table',
        headers: ['Transformed Equation', 'Point Mapping', 'Geometric Effect'],
        rows: [
          ['$y = f(x) + k$', '$(a, b) \\mapsto (a, b + k)$', 'Shift up by $k$ ($k > 0$) or down by $|k|$ ($k < 0$)'],
          ['$y = f(x - p)$', '$(a, b) \\mapsto (a + p, b)$', 'Shift right by $p$ ($p > 0$) or left by $|p|$ ($p < 0$)'],
          ['$y = -f(x)$', '$(a, b) \\mapsto (a, -b)$', 'Reflect across the $x$-axis'],
          ['$y = f(-x)$', '$(a, b) \\mapsto (-a, b)$', 'Reflect across the $y$-axis'],
          ['$y = f(2p - x)$', '$(a, b) \\mapsto (2p - a, b)$', 'Reflect across the line $x = p$'],
          ['$y = c\\,f(x)$ ($c > 0$)', '$(a, b) \\mapsto (a, cb)$', 'Vertical scale by factor $c$'],
          ['$y = f(cx)$ ($c > 0$)', '$(a, b) \\mapsto (a/c, b)$', 'Horizontal scale by factor $1/c$'],
          ['$y = |f(x)|$', '$(a, b) \\mapsto (a, |b|)$', 'Fold negative $y$-values above the $x$-axis'],
          ['$y = f(|x|)$', 'Keep $x \\ge 0$ and mirror', 'Drop left side; mirror right across $y$-axis'],
        ],
        caption: 'Reference summary of practical graph transformations',
      },
      { type: 'heading', text: '6. Combining Transformations in the Right Order' },
      {
        type: 'paragraph',
        text: 'When horizontal scaling and shifting appear together, order matters. For $y = f(2x - 6)$, either (1) shift right by $6$ first to get $f(x - 6)$, then compress horizontally by $2$ (replace $x$ with $2x$) to get $f(2x - 6)$; or (2) factor it as $f(2(x - 3))$, compress horizontally by $2$ first to get $f(2x)$, and then shift right by $3$. Always check one transformed anchor point to be certain.',
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Do Not Mix Up Shift and Reflection Order',
        body: [
          'Shifting $y = f(x)$ right by $4$ and then reflecting across the $y$-axis gives $f(-x - 4)$, not $f(4 - x)$. Since $f(4 - x) = f(-(x - 4))$, either reflect across the $y$-axis first ($f(-x)$) and then shift right by $4$, or reflect directly across $x = 2$.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t3-ex1',
        title: 'Tracking One Anchor Point Through Four Transformations',
        problem: String.raw`If $A(2, 6)$ lies on $y = f(x)$, find the corresponding point on: (a) $y = f(x - 3) + 1$, (b) $y = -2f(x)$, (c) $y = f(2x)$, and (d) $y = f(6 - x)$.`,
        steps: [
          String.raw`**(a) $y = f(x - 3) + 1$:** Solve $x - 3 = 2 \implies x = 5$ (right $3$) and $y = 6 + 1 = 7$ (up $1$). Point: $(5, 7)$.`,
          String.raw`**(b) $y = -2f(x)$:** Input stays $x = 2$; output scales to $y = -2(6) = -12$. Point: $(2, -12)$.`,
          String.raw`**(c) $y = f(2x)$:** Match $2x = 2 \implies x = 1$ (compressed horizontally by $2$); output stays $6$. Point: $(1, 6)$.`,
          String.raw`**(d) $y = f(6 - x)$:** Here $2p = 6 \implies p = 3$ (reflection across $x = 3$). Thus $x = 2(3) - 2 = 4$, $y = 6$. Check: $f(6 - 4) = f(2) = 6$. Point: $(4, 6)$.`,
        ],
        finalAnswer: String.raw`(a) $(5, 7)$, (b) $(2, -12)$, (c) $(1, 6)$, (d) $(4, 6)$`,
      },
      {
        id: 'ch1-t3-ex2',
        title: 'Building a Parabola Step by Step from y = x²',
        problem: String.raw`Describe how $g(x) = -2(x + 1)^2 + 6$ is obtained from $f(x) = x^2$, and find its vertex and intercepts.`,
        steps: [
          String.raw`**Step 1 (Horizontal shift):** $y = x^2 \to y = (x + 1)^2$ shifts left $1$ unit; vertex $(0, 0) \to (-1, 0)$.`,
          String.raw`**Step 2 (Vertical stretch and reflection):** $y = 2(x + 1)^2$ stretches vertically by $2$, then $y = -2(x + 1)^2$ reflects across the $x$-axis (opening downward). Vertex stays $(-1, 0)$.`,
          String.raw`**Step 3 (Vertical shift):** Adding $6$ lifts the curve $6$ units up; vertex moves to $(-1, 6)$.`,
          String.raw`**Step 4 (Intercepts):** $y$-intercept at $x = 0$: $g(0) = -2(1) + 6 = 4 \implies (0, 4)$. $x$-intercepts: $-2(x + 1)^2 + 6 = 0 \implies (x + 1)^2 = 3 \implies x = -1 \pm \sqrt{3}$.`,
        ],
        finalAnswer: String.raw`Vertex $(-1, 6)$, $y$-intercept $(0, 4)$, $x$-intercepts $(-1 - \sqrt{3}, 0)$ and $(-1 + \sqrt{3}, 0)$`,
      },
      {
        id: 'ch1-t3-ex3',
        title: 'Comparing |f(x)|, f(|x|), and |f(|x|)| for a Quadratic',
        problem: String.raw`For $f(x) = x^2 - 4x + 3$, identify the roots, vertices/turning points, and $y$-intercepts of $y = |f(x)|$, $y = f(|x|)$, and $y = |f(|x|)|$.`,
        steps: [
          String.raw`**Step 1 (Parent curve):** $f(x) = (x - 1)(x - 3)$ has roots $1, 3$, $y$-intercept $(0, 3)$, and vertex $(2, -1)$.`,
          String.raw`**Step 2 ($y = |f(x)|$):** Fold the negative dip on $(1, 3)$ upward. Roots stay $1, 3$, $y$-intercept stays $(0, 3)$, and $(2, -1)$ becomes a local peak $(2, 1)$.`,
          String.raw`**Step 3 ($y = f(|x|)$):** Keep $x \ge 0$ (roots $1, 3$, dip $(2, -1)$, $y$-intercept $(0, 3)$) and mirror across the $y$-axis, adding roots $-1, -3$ and dip $(-2, -1)$.`,
          String.raw`**Step 4 ($y = |f(|x|)|$):** Fold the two dips of $f(|x|)$ upward. Roots are $\pm 1, \pm 3$, two local peaks sit at $(\pm 2, 1)$, and the $y$-intercept stays $(0, 3)$.`,
        ],
        finalAnswer: String.raw`$|f(x)|$: roots $1, 3$, peak $(2, 1)$; $f(|x|)$: roots $\pm 1, \pm 3$, dips $(\pm 2, -1)$; $|f(|x|)|$: roots $\pm 1, \pm 3$, peaks $(\pm 2, 1)$`,
      },
      {
        id: 'ch1-t3-ex4',
        title: 'Reflecting Across x = p: y = f(4 - x)',
        problem: String.raw`Starting from $f(x) = x^2 - 2x$, identify the geometric transformation, roots, and vertex of $y = f(4 - x)$, then verify algebraically.`,
        steps: [
          String.raw`**Step 1 (Mirror line):** Comparing $f(2p - x) = f(4 - x)$ gives $2p = 4 \implies p = 2$, so reflect across $x = 2$.`,
          String.raw`**Step 2 (Parent landmarks):** $f(x) = x(x - 2)$ has roots $0, 2$ and vertex $(1, -1)$.`,
          String.raw`**Step 3 (Map points):** Using $(a, b) \mapsto (4 - a, b)$: $(0, 0) \mapsto (4, 0)$, $(2, 0) \mapsto (2, 0)$ (fixed on the mirror line), and $(1, -1) \mapsto (3, -1)$.`,
          String.raw`**Step 4 (Algebraic check):** $f(4 - x) = (4 - x)^2 - 2(4 - x) = (4 - x)(2 - x) = (x - 2)(x - 4)$, confirming roots $2, 4$ and vertex $(3, -1)$.`,
        ],
        finalAnswer: String.raw`Parabola reflected across $x = 2$; roots $2$ and $4$, vertex $(3, -1)$`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t3-q1',
        difficulty: 'Temel',
        prompt: String.raw`If $P(4, -3)$ lies on $y = f(x)$, find the corresponding point on $y = 2f(x + 1) - 5$.`,
        hint: String.raw`Set the inner argument $x + 1$ equal to $4$.`,
        answer: String.raw`$(3, -11)$`,
        steps: [
          String.raw`$x + 1 = 4 \implies x = 3$ (shifted $1$ unit left).`,
          String.raw`$y = 2f(4) - 5 = 2(-3) - 5 = -11$.`,
          String.raw`The transformed point is $(3, -11)$.`,
        ],
      },
      {
        id: 'ch1-t3-q2',
        difficulty: 'Orta',
        prompt: String.raw`Explain how to get $y = f(2 - x)$ from $y = f(x)$ both as a single reflection and as a reflection followed by a shift. Test on $P(5, 1)$.`,
        hint: String.raw`Match $2p = 2$, and also rewrite $f(2 - x) = f(-(x - 2))$.`,
        answer: String.raw`Reflect across $x = 1$; $P(5, 1) \mapsto (-3, 1)$`,
        steps: [
          String.raw`Single reflection: $2p = 2 \implies p = 1$ (across $x = 1$). So $(5, 1) \mapsto (2 - 5, 1) = (-3, 1)$.`,
          String.raw`Two steps: write $f(-(x - 2))$. Reflect across the $y$-axis first ($(5, 1) \mapsto (-5, 1)$), then shift $2$ units right ($(-5, 1) \mapsto (-3, 1)$).`,
          String.raw`Both routes agree at $(-3, 1)$.`,
        ],
      },
      {
        id: 'ch1-t3-q3',
        difficulty: 'Orta',
        prompt: String.raw`For $f(x) = x^2 - 2x - 3$, find the roots, turning points, and ranges of $g(x) = |f(x)|$ and $h(x) = f(|x|)$.`,
        hint: String.raw`Factor the parent quadratic as $(x - 3)(x + 1)$.`,
        answer: String.raw`$g$: roots $-1, 3$, peak $(1, 4)$, range $[0, \infty)$; $h$: roots $\pm 3$, dips $(\pm 1, -4)$, range $[-4, \infty)$`,
        steps: [
          String.raw`The parent $f(x) = (x - 3)(x + 1)$ has roots $-1, 3$, vertex $(1, -4)$, and $y$-intercept $(0, -3)$.`,
          String.raw`$g(x) = |f(x)|$ folds $(-1, 3)$ upward: roots $-1, 3$, local peak $(1, 4)$, range $[0, \infty)$.`,
          String.raw`$h(x) = f(|x|)$ keeps $x \ge 0$ (root $3$, dip $(1, -4)$, $y$-intercept $(0, -3)$) and mirrors across the $y$-axis: roots $-3, 3$, dips $(\pm 1, -4)$, range $[-4, \infty)$.`,
        ],
      },
      {
        id: 'ch1-t3-q4',
        difficulty: 'İleri',
        prompt: String.raw`Describe how $y = |2x - 4| - 3$ is built from $y = |x|$ and find its intercepts; also give both valid orders to construct $y = f(2x + 4)$ from $y = f(x)$.`,
        hint: String.raw`Rewrite $|2x - 4| = 2|x - 2|$ and compare $f(2x + 4)$ with $f(2(x + 2))$.`,
        answer: String.raw`Corner $(2, -3)$, $x$-intercepts $\frac{1}{2}, \frac{7}{2}$, $y$-intercept $(0, 1)$; shift left $4$ then compress by $2$ (or compress by $2$ then shift left $2$)`,
        steps: [
          String.raw`$y = |2(x - 2)| - 3 = 2|x - 2| - 3$: shift $y = |x|$ right $2$, stretch vertically by $2$, and shift down $3$.`,
          String.raw`Corner $(2, -3)$; $y$-intercept $y = 2(2) - 3 = 1 \implies (0, 1)$; $x$-intercepts from $2|x - 2| = 3 \implies |x - 2| = \frac{3}{2} \implies x = \frac{1}{2}, \frac{7}{2}$.`,
          String.raw`For $f(2x + 4)$: (1) shift left $4$ to $f(x + 4)$, then compress horizontally by $2$ to $f(2x + 4)$; or (2) write $f(2(x + 2))$, compress horizontally by $2$ to $f(2x)$, then shift left $2$.`,
        ],
      },
    ],
  },

  {
    id: 'ch1-t4',
    chapterId: 'ch1',
    number: '1.4',
    title: 'Trigonometric Functions',
    shortSummary: 'Radians, unit circle, graphs, angle-sum, and double/half-angle identities.',
    pdfPages: 'Book pp. 54–63',
    blocks: [
      { type: 'heading', text: '1. From Degrees to Radians: Why Calculus Prefers Radians' },
      {
        type: 'paragraph',
        text: 'Splitting a circle into $360$ degrees is a convenient historical convention, not a fact of geometry. **Radians** measure an angle directly by the arc length it cuts off on the unit circle (radius $1$). Because the full circumference is $2\\pi$, we have $360^\\circ = 2\\pi$ radians and $180^\\circ = \\pi$ radians. By similarity with a circle of radius $r$, arc length requires no extra conversion factor:',
      },
      {
        type: 'formula',
        latex: String.raw`s = r\theta \qquad (\theta \text{ in radians}), \qquad \theta_{\text{rad}} = \theta_{\text{deg}} \cdot \frac{\pi}{180^\circ}`,
        caption: 'Arc length and degree-to-radian conversion formulas',
      },
      {
        type: 'paragraph',
        text: 'In Chapters 2 and 3, clean identities like $\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$ and $(\\sin x)\' = \\cos x$ depend on radian measure. Using degrees would clutter every single derivative with a factor of $\\frac{\\pi}{180}$.',
      },
      {
        type: 'table',
        headers: ['Degrees', '$0^\\circ$', '$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$', '$120^\\circ$', '$135^\\circ$', '$150^\\circ$', '$180^\\circ$', '$270^\\circ$', '$360^\\circ$'],
        rows: [
          ['Radians', '$0$', '$\\frac{\\pi}{6}$', '$\\frac{\\pi}{4}$', '$\\frac{\\pi}{3}$', '$\\frac{\\pi}{2}$', '$\\frac{2\\pi}{3}$', '$\\frac{3\\pi}{4}$', '$\\frac{5\\pi}{6}$', '$\\pi$', '$\\frac{3\\pi}{2}$', '$2\\pi$'],
        ],
        caption: 'Common angles in degrees and radians',
      },
      { type: 'heading', text: '2. The Unit Circle, Six Functions, and Quadrant Signs' },
      {
        type: 'paragraph',
        text: 'Rotate counterclockwise by angle $\\theta$ from the positive $x$-axis on the unit circle $x^2 + y^2 = 1$ to reach a point $P(x, y)$. By definition, $x = \\cos\\theta$ and $y = \\sin\\theta$. Similar right triangles link this immediately to the classical ratios on a right triangle of hypotenuse $r$: $\\sin\\theta = \\frac{\\text{opposite}}{\\text{hypotenuse}}$ and $\\cos\\theta = \\frac{\\text{adjacent}}{\\text{hypotenuse}}$.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'The Six Trigonometric Functions',
        body: [
          'For every $\\theta \\in \\mathbb{R}$, $-1 \\le \\cos\\theta \\le 1$ and $-1 \\le \\sin\\theta \\le 1$. The remaining four functions are defined wherever denominators are nonzero:',
        ],
        latex: String.raw`\tan\theta = \frac{\sin\theta}{\cos\theta}, \quad \cot\theta = \frac{\cos\theta}{\sin\theta}, \quad \sec\theta = \frac{1}{\cos\theta}, \quad \csc\theta = \frac{1}{\sin\theta}`,
      },
      {
        type: 'diagram',
        diagramId: 'unit-circle-trig',
        caption: 'Unit circle coordinates (cos θ, sin θ), Pythagorean right triangle, and quadrant signs',
      },
      {
        type: 'paragraph',
        text: 'Quadrant signs come straight from the signs of $(x, y) = (\\cos\\theta, \\sin\\theta)$: QI ($0 < \\theta < \\pi/2$) both positive; QII ($\\pi/2 < \\theta < \\pi$) $\\cos < 0, \\sin > 0$; QIII ($\\pi < \\theta < 3\\pi/2$) both negative; QIV ($3\\pi/2 < \\theta < 2\\pi$) $\\cos > 0, \\sin < 0$. Special values follow directly from cutting an equilateral triangle of side $2$ (altitude $\\sqrt{3}$) and using an isosceles right triangle with legs $1$ (hypotenuse $\\sqrt{2}$).',
      },
      {
        type: 'table',
        headers: ['$\\theta$', '$0$', '$\\frac{\\pi}{6}$', '$\\frac{\\pi}{4}$', '$\\frac{\\pi}{3}$', '$\\frac{\\pi}{2}$', '$\\frac{2\\pi}{3}$', '$\\frac{3\\pi}{4}$', '$\\frac{5\\pi}{6}$', '$\\pi$'],
        rows: [
          ['$\\sin\\theta$', '$0$', '$\\frac{1}{2}$', '$\\frac{\\sqrt{2}}{2}$', '$\\frac{\\sqrt{3}}{2}$', '$1$', '$\\frac{\\sqrt{3}}{2}$', '$\\frac{\\sqrt{2}}{2}$', '$\\frac{1}{2}$', '$0$'],
          ['$\\cos\\theta$', '$1$', '$\\frac{\\sqrt{3}}{2}$', '$\\frac{\\sqrt{2}}{2}$', '$\\frac{1}{2}$', '$0$', '$-\\frac{1}{2}$', '$-\\frac{\\sqrt{2}}{2}$', '$-\\frac{\\sqrt{3}}{2}$', '$-1$'],
          ['$\\tan\\theta$', '$0$', '$\\frac{1}{\\sqrt{3}}$', '$1$', '$\\sqrt{3}$', 'undef.', '$-\\sqrt{3}$', '$-1$', '$-\\frac{1}{\\sqrt{3}}$', '$0$'],
          ['$\\cot\\theta$', 'undef.', '$\\sqrt{3}$', '$1$', '$\\frac{1}{\\sqrt{3}}$', '$0$', '$-\\frac{1}{\\sqrt{3}}$', '$-1$', '$-\\sqrt{3}$', 'undef.'],
        ],
        caption: 'Exact trigonometric values at standard angles',
      },
      { type: 'heading', text: '3. Pythagorean Identity and Parity' },
      {
        type: 'paragraph',
        text: 'Because $P(\\cos\\theta, \\sin\\theta)$ sits on $x^2 + y^2 = 1$, the Pythagorean identity drops out immediately. Moreover, rotating by $-\\theta$ reflects $P$ across the $x$-axis, keeping $x$ unchanged and negating $y$.',
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\cos^2\theta + \sin^2\theta &= 1 \\
1 + \tan^2\theta &= \sec^2\theta \quad (\cos\theta \neq 0) \\
1 + \cot^2\theta &= \csc^2\theta \quad (\sin\theta \neq 0) \\
\cos(-\theta) &= \cos\theta \text{ (even)}, \qquad \sin(-\theta) = -\sin\theta \text{ (odd)}
\end{aligned}`,
        caption: 'Pythagorean identities and even/odd symmetries',
      },
      { type: 'heading', text: '4. Step-by-Step Proof of the Angle-Addition Formulas' },
      {
        type: 'paragraph',
        text: 'Nearly all trigonometric identities flow from one master formula: $\\cos(\\theta - \\gamma) = \\cos\\theta\\cos\\gamma + \\sin\\theta\\sin\\gamma$. Place $A(\\cos\\gamma, \\sin\\gamma)$ and $B(\\cos\\theta, \\sin\\theta)$ on the unit circle, and rotate both back by $\\gamma$ to $C(1, 0)$ and $D(\\cos(\\theta - \\gamma), \\sin(\\theta - \\gamma))$. Both chords subtend the same central angle $\\theta - \\gamma$, so $|AB|^2 = |CD|^2$:',
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
|AB|^2 &= (\cos\theta - \cos\gamma)^2 + (\sin\theta - \sin\gamma)^2 = 2 - 2(\cos\theta\cos\gamma + \sin\theta\sin\gamma) \\
|CD|^2 &= (\cos(\theta - \gamma) - 1)^2 + \sin^2(\theta - \gamma) = 2 - 2\cos(\theta - \gamma) \\
|AB|^2 = |CD|^2 &\implies \cos(\theta - \gamma) = \cos\theta\cos\gamma + \sin\theta\sin\gamma
\end{aligned}`,
        caption: 'Unit-circle proof of the cosine difference formula',
      },
      {
        type: 'paragraph',
        text: 'Replacing $\\gamma$ with $-\\gamma$ (using even/odd parity) immediately yields $\\cos(\\theta + \\gamma)$. Using the cofunction identity $\\sin u = \\cos(\\frac{\\pi}{2} - u)$ gives $\\sin(\\theta + \\gamma) = \\cos((\\frac{\\pi}{2} - \\theta) - \\gamma) = \\sin\\theta\\cos\\gamma + \\cos\\theta\\sin\\gamma$. Dividing sine by cosine and dividing top and bottom by $\\cos\\theta\\cos\\gamma$ yields the tangent formulas.',
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\cos(\theta \pm \gamma) &= \cos\theta\cos\gamma \mp \sin\theta\sin\gamma \\
\sin(\theta \pm \gamma) &= \sin\theta\cos\gamma \pm \cos\theta\sin\gamma \\
\tan(\theta \pm \gamma) &= \frac{\tan\theta \pm \tan\gamma}{1 \mp \tan\theta\tan\gamma}
\end{aligned}`,
        caption: 'Angle sum and difference identities (read top signs together, bottom signs together)',
      },
      { type: 'heading', text: '5. Double-Angle, Half-Angle, and Product-to-Sum Identities' },
      {
        type: 'paragraph',
        text: 'Setting $\\gamma = \\theta$ produces the double-angle formulas. Solving $\\cos 2\\theta = 1 - 2\\sin^2\\theta$ and $\\cos 2\\theta = 2\\cos^2\\theta - 1$ for the squared terms yields the power-reducing (half-angle) formulas.',
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\sin 2\theta &= 2\sin\theta\cos\theta \\
\cos 2\theta &= \cos^2\theta - \sin^2\theta = 2\cos^2\theta - 1 = 1 - 2\sin^2\theta \\
\tan 2\theta &= \frac{2\tan\theta}{1 - \tan^2\theta} \\
\sin^2\theta &= \frac{1 - \cos 2\theta}{2}, \qquad \cos^2\theta = \frac{1 + \cos 2\theta}{2}
\end{aligned}`,
        caption: 'Double-angle and power-reducing / half-angle identities',
      },
      {
        type: 'paragraph',
        text: 'Adding and subtracting the sum and difference identities produces the **product-to-sum** formulas. Setting $\\alpha + \\beta = p$ and $\\alpha - \\beta = q$ (so $\\alpha = \\frac{p+q}{2}$, $\\beta = \\frac{p-q}{2}$) turns them into the **sum-to-product** formulas:',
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
        caption: 'Product-to-sum and sum-to-product identities',
      },
      { type: 'heading', text: '6. Periodicity and Graphs of Trigonometric Functions' },
      {
        type: 'paragraph',
        text: 'One full turn ($2\\pi$) brings you back to the exact same point on the unit circle, so $\\sin x$ and $\\cos x$ have fundamental period $2\\pi$. For $\\tan x$ and $\\cot x$, a half turn ($\\pi$) negates both $\\sin x$ and $\\cos x$, leaving their ratio unchanged, so their fundamental period is $\\pi$. Because $\\sin(x + \\frac{\\pi}{2}) = \\cos x$, the cosine graph is just the sine graph shifted $\\frac{\\pi}{2}$ units left.',
      },
      {
        type: 'table',
        headers: ['Function', 'Domain ($k \\in \\mathbb{Z}$)', 'Range', 'Fundamental Period', 'Parity'],
        rows: [
          ['$\\sin x$', '$\\mathbb{R}$', '$[-1, 1]$', '$2\\pi$', 'Odd'],
          ['$\\cos x$', '$\\mathbb{R}$', '$[-1, 1]$', '$2\\pi$', 'Even'],
          ['$\\tan x$', '$\\mathbb{R} \\setminus \\{(2k+1)\\frac{\\pi}{2}\\}$', '$\\mathbb{R}$', '$\\pi$', 'Odd'],
          ['$\\cot x$', '$\\mathbb{R} \\setminus \\{k\\pi\\}$', '$\\mathbb{R}$', '$\\pi$', 'Odd'],
          ['$\\sec x$', '$\\mathbb{R} \\setminus \\{(2k+1)\\frac{\\pi}{2}\\}$', '$(-\\infty, -1] \\cup [1, \\infty)$', '$2\\pi$', 'Even'],
          ['$\\csc x$', '$\\mathbb{R} \\setminus \\{k\\pi\\}$', '$(-\\infty, -1] \\cup [1, \\infty)$', '$2\\pi$', 'Odd'],
        ],
        caption: 'Domains, ranges, fundamental periods, and parity of the six trig functions',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Fundamental Period Rules (Theorem 1.1)',
        body: [
          'For any positive integer $m$ and real numbers $a, b$ with $a \\neq 0$:',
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
        title: 'Trap with Sums of Periodic Functions (Corollary 1.1)',
        body: [
          'If $T$ is a common period of $f$ and $g$, then $T$ is a period of $f + g$, but it **may not be the fundamental period**. Both $\\sin^4 x$ and $\\cos^4 x$ have fundamental period $\\pi$, yet their sum $\\sin^4 x + \\cos^4 x = \\frac{3}{4} + \\frac{1}{4}\\cos 4x$ has fundamental period $\\frac{\\pi}{2}$. Worse still, $\\sin^2 x + \\cos^2 x = 1$ has every positive number as a period and therefore no fundamental period at all.',
        ],
      },
      { type: 'heading', text: '7. Laws of Sines and Cosines' },
      {
        type: 'paragraph',
        text: 'For general (non-right) triangles $ABC$, the Law of Cosines generalizes the Pythagorean theorem while the Law of Sines ties each side-to-sine ratio to the diameter of the circumscribed circle.',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Law of Sines and Law of Cosines (Theorems 1.2 & 1.3)',
        body: [
          'In triangle $ABC$ with sides $a = |BC|$, $b = |AC|$, $c = |AB|$ and circumradius $R$:',
        ],
        latex: String.raw`\begin{aligned}
\text{Law of Sines:}\quad &\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R \\[4pt]
\text{Law of Cosines:}\quad &a^2 = b^2 + c^2 - 2bc\cos A \\
&b^2 = a^2 + c^2 - 2ac\cos B \\
&c^2 = a^2 + b^2 - 2ab\cos C
\end{aligned}`,
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t4-ex1',
        title: 'Radian Conversions, Arc Length, and Exact Reductions',
        problem: String.raw`(a) Convert $210^\circ$ to radians and $\frac{5\pi}{12}$ radians to degrees. (b) Find the arc length intercepted by a central angle of $\frac{3\pi}{4}$ on a circle of radius $8$. (c) Evaluate $\sin\!\left(\frac{11\pi}{6}\right) + \cos\!\left(\frac{4\pi}{3}\right) + \tan\!\left(-\frac{\pi}{4}\right)$.`,
        steps: [
          String.raw`**(a) Conversions:** $210^\circ \cdot \frac{\pi}{180^\circ} = \frac{7\pi}{6}$, and $\frac{5\pi}{12} \cdot \frac{180^\circ}{\pi} = 5 \cdot 15^\circ = 75^\circ$.`,
          String.raw`**(b) Arc length:** $s = r\theta = 8 \cdot \frac{3\pi}{4} = 6\pi$.`,
          String.raw`**(c) Reductions:** $\sin\!\left(\frac{11\pi}{6}\right) = \sin\!\left(2\pi - \frac{\pi}{6}\right) = -\sin\frac{\pi}{6} = -\frac{1}{2}$ (QIV).`,
          String.raw`$\cos\!\left(\frac{4\pi}{3}\right) = \cos\!\left(\pi + \frac{\pi}{3}\right) = -\cos\frac{\pi}{3} = -\frac{1}{2}$ (QIII), and $\tan\!\left(-\frac{\pi}{4}\right) = -\tan\frac{\pi}{4} = -1$ (odd). Sum: $-\frac{1}{2} - \frac{1}{2} - 1 = -2$.`,
        ],
        finalAnswer: String.raw`(a) $\frac{7\pi}{6}$ and $75^\circ$; (b) $6\pi$; (c) $-2$`,
      },
      {
        id: 'ch1-t4-ex2',
        title: 'Angle-Addition Identities with Quadrant Signs',
        problem: String.raw`Compute the exact value of $\cos 75^\circ$. Also find $\sin(\alpha + \beta)$ given $\sin\alpha = \frac{3}{5}$ ($\frac{\pi}{2} < \alpha < \pi$) and $\cos\beta = -\frac{5}{13}$ ($\pi < \beta < \frac{3\pi}{2}$).`,
        steps: [
          String.raw`**Step 1 ($\cos 75^\circ$):** $\cos(45^\circ + 30^\circ) = \cos 45^\circ\cos 30^\circ - \sin 45^\circ\sin 30^\circ = \frac{\sqrt{2}}{2} \cdot \frac{\sqrt{3}}{2} - \frac{\sqrt{2}}{2} \cdot \frac{1}{2} = \frac{\sqrt{6} - \sqrt{2}}{4}$.`,
          String.raw`**Step 2 (Missing ratios):** $\alpha$ is in QII ($\cos\alpha < 0$), so $\cos\alpha = -\sqrt{1 - \frac{9}{25}} = -\frac{4}{5}$. $\beta$ is in QIII ($\sin\beta < 0$), so $\sin\beta = -\sqrt{1 - \frac{25}{169}} = -\frac{12}{13}$.`,
          String.raw`**Step 3 ($\sin(\alpha + \beta)$):** $\sin\alpha\cos\beta + \cos\alpha\sin\beta = \frac{3}{5}\!\left(-\frac{5}{13}\right) + \left(-\frac{4}{5}\right)\!\left(-\frac{12}{13}\right) = \frac{-15 + 48}{65} = \frac{33}{65}$.`,
        ],
        finalAnswer: String.raw`$\cos 75^\circ = \frac{\sqrt{6} - \sqrt{2}}{4}$, $\sin(\alpha + \beta) = \frac{33}{65}$`,
      },
      {
        id: 'ch1-t4-ex3',
        title: 'Double-Angle and Half-Angle Applications',
        problem: String.raw`Given $\tan\theta = -\frac{3}{4}$ with $\theta \in (\frac{\pi}{2}, \pi)$, compute $\sin 2\theta$ and $\cos 2\theta$; also find the exact value of $\cos\frac{\pi}{8}$.`,
        steps: [
          String.raw`**Step 1 ($\sin\theta$ and $\cos\theta$):** From a $3$-$4$-$5$ right triangle and QII signs ($\sin > 0, \cos < 0$), $\sin\theta = \frac{3}{5}$ and $\cos\theta = -\frac{4}{5}$.`,
          String.raw`**Step 2 (Double angle):** $\sin 2\theta = 2\!\left(\frac{3}{5}\right)\!\left(-\frac{4}{5}\right) = -\frac{24}{25}$, and $\cos 2\theta = \cos^2\theta - \sin^2\theta = \frac{16}{25} - \frac{9}{25} = \frac{7}{25}$. Check: $(-24)^2 + 7^2 = 576 + 49 = 625 = 25^2$.`,
          String.raw`**Step 3 ($\cos\frac{\pi}{8}$):** $\cos^2\frac{\pi}{8} = \frac{1 + \cos(\pi/4)}{2} = \frac{1 + \sqrt{2}/2}{2} = \frac{2 + \sqrt{2}}{4}$. Since $\frac{\pi}{8}$ lies in QI, take the positive root: $\cos\frac{\pi}{8} = \frac{\sqrt{2 + \sqrt{2}}}{2}$.`,
        ],
        finalAnswer: String.raw`$\sin 2\theta = -\frac{24}{25}$, $\cos 2\theta = \frac{7}{25}$, $\cos\frac{\pi}{8} = \frac{\sqrt{2 + \sqrt{2}}}{2}$`,
      },
      {
        id: 'ch1-t4-ex4',
        title: 'Fundamental Periods and Period Halving: sin⁴ x + cos⁴ x',
        problem: String.raw`Find the fundamental periods of: (a) $f(x) = 3\sin\!\left(4x - \frac{\pi}{3}\right)$, (b) $g(x) = \cos^2(3x)$, (c) $h(x) = \tan^3(2x + 1)$, and (d) $k(x) = \sin^4 x + \cos^4 x$.`,
        steps: [
          String.raw`**(a), (b), (c) By Theorem 1.1:** $T_f = \frac{2\pi}{|4|} = \frac{\pi}{2}$; even power gives $T_g = \frac{\pi}{|3|} = \frac{\pi}{3}$; any positive power of $\tan$ gives $T_h = \frac{\pi}{|2|} = \frac{\pi}{2}$.`,
          String.raw`**(d) Algebraic rewrite:** $k(x) = (\sin^2 x + \cos^2 x)^2 - 2\sin^2 x\cos^2 x = 1 - \frac{1}{2}(2\sin x\cos x)^2 = 1 - \frac{1}{2}\sin^2(2x)$.`,
          String.raw`**Power reduction:** Substituting $\sin^2(2x) = \frac{1 - \cos 4x}{2}$ gives $k(x) = 1 - \frac{1 - \cos 4x}{4} = \frac{3}{4} + \frac{1}{4}\cos 4x$.`,
          String.raw`**Fundamental period:** Constants and amplitudes do not affect period, so $T_k = \frac{2\pi}{4} = \frac{\pi}{2}$—half the individual period $\pi$!`,
        ],
        finalAnswer: String.raw`$T_f = \frac{\pi}{2}$, $T_g = \frac{\pi}{3}$, $T_h = \frac{\pi}{2}$, $T_k = \frac{\pi}{2}$`,
      },
      {
        id: 'ch1-t4-ex5',
        title: 'Sum-to-Product and Laws of Sines & Cosines',
        problem: String.raw`(a) Simplify $\frac{\sin 5x + \sin x}{\cos 5x + \cos x}$. (b) In $\triangle ABC$ with $a = 4$, $b = 7$, $C = 60^\circ$, find $c$. (c) In another $\triangle ABC$ with $A = 45^\circ$, $B = 75^\circ$, $c = 6$, find $a$.`,
        steps: [
          String.raw`**(a) Sum-to-product:** Numerator $= 2\sin 3x\cos 2x$; denominator $= 2\cos 3x\cos 2x$. For $\cos 2x \neq 0$ and $\cos 3x \neq 0$, this simplifies to $\tan 3x$.`,
          String.raw`**(b) Law of Cosines:** $c^2 = 16 + 49 - 2(4)(7)\!\left(\frac{1}{2}\right) = 65 - 28 = 37 \implies c = \sqrt{37}$.`,
          String.raw`**(c) Law of Sines:** First find $C = 180^\circ - (45^\circ + 75^\circ) = 60^\circ$. Then $\frac{a}{\sin 45^\circ} = \frac{6}{\sin 60^\circ} \implies a = \frac{6(\sqrt{2}/2)}{\sqrt{3}/2} = \frac{6\sqrt{2}}{\sqrt{3}} = 2\sqrt{6}$.`,
        ],
        finalAnswer: String.raw`(a) $\tan 3x$; (b) $\sqrt{37}$; (c) $2\sqrt{6}$`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t4-q1',
        difficulty: 'Temel',
        prompt: String.raw`Convert $225^\circ$ and $-135^\circ$ to radians, and evaluate $\cos\frac{5\pi}{6}$, $\sin\frac{4\pi}{3}$, and $\tan\frac{7\pi}{4}$.`,
        hint: String.raw`Identify each quadrant and apply $\pi - \theta$, $\pi + \theta$, or $2\pi - \theta$.`,
        answer: String.raw`$\frac{5\pi}{4}$, $-\frac{3\pi}{4}$; values $-\frac{\sqrt{3}}{2}$, $-\frac{\sqrt{3}}{2}$, $-1$`,
        steps: [
          String.raw`$225^\circ \cdot \frac{\pi}{180^\circ} = \frac{5\pi}{4}$ and $-135^\circ \cdot \frac{\pi}{180^\circ} = -\frac{3\pi}{4}$.`,
          String.raw`$\cos\frac{5\pi}{6} = \cos\!\left(\pi - \frac{\pi}{6}\right) = -\frac{\sqrt{3}}{2}$ (QII).`,
          String.raw`$\sin\frac{4\pi}{3} = \sin\!\left(\pi + \frac{\pi}{3}\right) = -\frac{\sqrt{3}}{2}$ (QIII).`,
          String.raw`$\tan\frac{7\pi}{4} = \tan\!\left(2\pi - \frac{\pi}{4}\right) = -1$ (QIV).`,
        ],
      },
      {
        id: 'ch1-t4-q2',
        difficulty: 'Temel',
        prompt: String.raw`Find the fundamental periods of $f(x) = \cos\!\left(\frac{x}{2} + 1\right)$, $g(x) = \sin^3(4x)$, and $h(x) = \cot\!\left(3x - \frac{\pi}{6}\right)$.`,
        hint: String.raw`Check the parity of each exponent and divide by $|a|$.`,
        answer: String.raw`$T_f = 4\pi$, $T_g = \frac{\pi}{2}$, $T_h = \frac{\pi}{3}$`,
        steps: [
          String.raw`For $f$, $a = \frac{1}{2}$ and exponent $1$ (odd): $T_f = \frac{2\pi}{1/2} = 4\pi$.`,
          String.raw`For $g$, $a = 4$ and exponent $3$ (odd): $T_g = \frac{2\pi}{4} = \frac{\pi}{2}$.`,
          String.raw`For $h$, $a = 3$ and $\cot$ has base period $\pi$: $T_h = \frac{\pi}{3}$.`,
        ],
      },
      {
        id: 'ch1-t4-q3',
        difficulty: 'Orta',
        prompt: String.raw`Verify the identity $\frac{1 - \cos 2x}{\sin 2x} = \tan x$ and use it to evaluate $\tan 15^\circ$.`,
        hint: String.raw`Substitute $\cos 2x = 1 - 2\sin^2 x$ and $\sin 2x = 2\sin x\cos x$.`,
        answer: String.raw`$\tan 15^\circ = 2 - \sqrt{3}$`,
        steps: [
          String.raw`Left side: $\frac{1 - (1 - 2\sin^2 x)}{2\sin x\cos x} = \frac{2\sin^2 x}{2\sin x\cos x} = \frac{\sin x}{\cos x} = \tan x$ ($\sin x \neq 0, \cos x \neq 0$).`,
          String.raw`Setting $x = 15^\circ$ ($2x = 30^\circ$): $\tan 15^\circ = \frac{1 - \cos 30^\circ}{\sin 30^\circ} = \frac{1 - \sqrt{3}/2}{1/2} = 2 - \sqrt{3}$.`,
        ],
      },
      {
        id: 'ch1-t4-q4',
        difficulty: 'Orta',
        prompt: String.raw`Given $\cos x = -\frac{3}{5}$ with $\pi < x < \frac{3\pi}{2}$, find $\sin x$, $\sin\frac{x}{2}$, and $\cos\frac{x}{2}$.`,
        hint: String.raw`Determine the quadrant of $\frac{x}{2}$ first so you pick the right square-root signs.`,
        answer: String.raw`$\sin x = -\frac{4}{5}$, $\sin\frac{x}{2} = \frac{2\sqrt{5}}{5}$, $\cos\frac{x}{2} = -\frac{\sqrt{5}}{5}$`,
        steps: [
          String.raw`Since $x$ lies in QIII, $\sin x = -\sqrt{1 - \frac{9}{25}} = -\frac{4}{5}$.`,
          String.raw`Dividing $\pi < x < \frac{3\pi}{2}$ by $2$ gives $\frac{\pi}{2} < \frac{x}{2} < \frac{3\pi}{4}$ (QII), where $\sin\frac{x}{2} > 0$ and $\cos\frac{x}{2} < 0$.`,
          String.raw`$\sin\frac{x}{2} = +\sqrt{\frac{1 - (-3/5)}{2}} = \sqrt{\frac{4}{5}} = \frac{2\sqrt{5}}{5}$.`,
          String.raw`$\cos\frac{x}{2} = -\sqrt{\frac{1 + (-3/5)}{2}} = -\sqrt{\frac{1}{5}} = -\frac{\sqrt{5}}{5}$. Check: $2\sin\frac{x}{2}\cos\frac{x}{2} = -\frac{4}{5} = \sin x$.`,
        ],
      },
      {
        id: 'ch1-t4-q5',
        difficulty: 'İleri',
        prompt: String.raw`Write $\cos 3x\cos x$ as a sum, and find the fundamental period of $f(x) = \sin^6 x + \cos^6 x$.`,
        hint: String.raw`Apply $a^3 + b^3 = (a + b)^3 - 3ab(a + b)$ with $a = \sin^2 x$ and $b = \cos^2 x$.`,
        answer: String.raw`$\frac{1}{2}(\cos 4x + \cos 2x)$; fundamental period $\frac{\pi}{2}$`,
        steps: [
          String.raw`Product-to-sum: $\cos 3x\cos x = \frac{1}{2}[\cos 4x + \cos 2x]$.`,
          String.raw`Since $a + b = \sin^2 x + \cos^2 x = 1$, we get $f(x) = 1^3 - 3\sin^2 x\cos^2 x = 1 - \frac{3}{4}\sin^2(2x)$.`,
          String.raw`Using $\sin^2(2x) = \frac{1 - \cos 4x}{2}$ yields $f(x) = 1 - \frac{3}{8}(1 - \cos 4x) = \frac{5}{8} + \frac{3}{8}\cos 4x$.`,
          String.raw`Thus the fundamental period is $\frac{2\pi}{4} = \frac{\pi}{2}$. Check: $f(0) = f(\pi/2) = 1$ and $f(\pi/4) = \frac{1}{4}$.`,
        ],
      },
    ],
  },
];
