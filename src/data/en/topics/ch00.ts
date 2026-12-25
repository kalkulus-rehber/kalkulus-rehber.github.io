import type { TopicContent } from '../../../types/curriculum';

export const CH00_TOPICS_EN: TopicContent[] = [
  {
    id: 'ch0-t1',
    chapterId: 'ch0',
    number: '0.1',
    title: 'Sets',
    shortSummary: 'Subsets, union, intersection, difference, complement, cardinality, and Cartesian product.',
    pdfPages: 'Book pp. 1–3, 12',
    blocks: [
      {
        type: 'heading',
        text: 'Why Does Calculus Begin with Sets?',
      },
      {
        type: 'paragraph',
        text: String.raw`Whenever we define a function we ask "which numbers can we plug in?", when we solve an inequality we ask "which values of $x$ satisfy the condition?", and when we take a limit we ask "on which interval are we approaching $a$?". Each answer is a collection of numbers. In mathematics we call such collections **sets**, making set language the shared grammar of calculus.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Set, Element, and Ways of Specifying a Set',
        body: [
          String.raw`A collection of objects sharing a well-defined property is called a **set**, and each object inside it is an **element**. If $a$ belongs to $A$ we write $a \in A$; otherwise we write $a \notin A$.`,
          String.raw`We can specify a set in two ways: by **roster notation**, listing elements explicitly ($A = \{1, 2, 3\}$), or by **set-builder notation**, stating the defining rule ($A = \{x : x \text{ is prime and } x < 10\}$). The colon $:$ reads "such that."`,
        ],
      },
      {
        type: 'heading',
        text: 'Subsets, Equality, and the Empty Set',
      },
      {
        type: 'paragraph',
        text: String.raw`To compare two sets we ask whether one sits completely inside the other. Every natural number is also an integer, which in logical form reads $x \in \mathbb{N} \Rightarrow x \in \mathbb{Z}$.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Subset, Proper Subset, Equal Sets, and Empty Set',
        body: [
          String.raw`**Subset:** If every element of $A$ is also an element of $B$, then $A$ is a subset of $B$, written $A \subset B$ (or $A \subseteq B$): $A \subset B \iff [x \in A \Rightarrow x \in B]$.`,
          String.raw`**Proper subset:** If $A \subset B$ and $A \neq B$, then $A$ is a proper subset of $B$.`,
          String.raw`**Set equality:** Two sets contain the exact same elements precisely when each contains the other: $A = B \iff (A \subset B \text{ and } B \subset A)$. Proving both inclusions separately is the standard proof template.`,
          String.raw`**Empty set:** The set with no elements is the empty set, denoted $\varnothing$. Since there is no element in $\varnothing$ that could fail to be in $A$, the inclusion $\varnothing \subset A$ holds for every set $A$.`,
        ],
      },
      {
        type: 'heading',
        text: 'Set Operations and Venn Diagrams',
      },
      {
        type: 'paragraph',
        text: String.raw`Most problems look for values satisfying several conditions at once ("and") or at least one condition ("or"). We take intersections when solving systems of inequalities, unions when combining piecewise cases, and set differences when removing points where a denominator vanishes.`,
      },
      {
        type: 'table',
        headers: ['Operation', 'Notation', 'Set-Builder Definition', 'Logical Meaning'],
        rows: [
          ['Union', String.raw`$A \cup B$`, String.raw`$\{x : x \in A \text{ or } x \in B\}$`, 'or (at least one)'],
          ['Intersection', String.raw`$A \cap B$`, String.raw`$\{x : x \in A \text{ and } x \in B\}$`, 'and (both)'],
          ['Difference', String.raw`$A \setminus B$`, String.raw`$\{x : x \in A \text{ and } x \notin B\}$`, String.raw`in $A$ but not in $B$`],
          ['Complement', String.raw`$A'$`, String.raw`$\{x \in E : x \notin A\}$`, String.raw`in universal set $E$, not in $A$`],
        ],
        caption: 'Core set operations paired with their logical connectives.',
      },
      {
        type: 'diagram',
        diagramId: 'venn-operations',
        caption: 'Geometric illustration of union, intersection, difference, and complement in a Venn diagram.',
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Disjoint Sets and De Morgan Laws',
        body: [
          String.raw`If two sets share no elements, i.e., $A \cap B = \varnothing$, then $A$ and $B$ are called **disjoint sets**.`,
          String.raw`Taking a complement turns unions into intersections and vice versa. Moreover, difference can be rewritten via complements as $A \setminus B = A \cap B'$.`,
        ],
        latex: String.raw`\begin{aligned} (A \cup B)' &= A' \cap B' \\ (A \cap B)' &= A' \cup B' \\ A \setminus (B \cap C) &= (A \setminus B) \cup (A \setminus C) \end{aligned}`,
      },
      {
        type: 'heading',
        text: 'Cardinality (Inclusion–Exclusion Principle)',
      },
      {
        type: 'paragraph',
        text: String.raw`The number of elements in a finite set $A$ is denoted $s(A)$ (or $n(A)$). When counting $A \cup B$, adding $s(A) + s(B)$ counts the overlap $A \cap B$ twice. Subtracting $s(A \cap B)$ once restores the exact count.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned} s(A \cup B) &= s(A) + s(B) - s(A \cap B) \\ s(A \cup B \cup C) &= s(A) + s(B) + s(C) - s(A \cap B) - s(A \cap C) - s(B \cap C) + s(A \cap B \cap C) \end{aligned}`,
        caption: 'Inclusion–exclusion formulas for two and three finite sets.',
      },
      {
        type: 'paragraph',
        text: String.raw`Where does the three-set formula come from? Group $(A \cup B) \cup C$ and apply the two-set rule to get $s(A \cup B) + s(C) - s((A \cup B) \cap C)$. Distributing gives $(A \cup B) \cap C = (A \cap C) \cup (B \cap C)$; applying the two-set rule one more time shows that the central triple overlap $A \cap B \cap C$ gets added three times and subtracted three times, so we must add it back once at the end.`,
      },
      {
        type: 'heading',
        text: 'Cartesian Product: From the Number Line to the Plane',
      },
      {
        type: 'paragraph',
        text: String.raw`A single set keeps us on a one-dimensional list or line. To plot graphs of functions, we need ordered pairs $(x, y)$ where position matters: $(1, 3)$ and $(3, 1)$ are distinct points in the plane. The **Cartesian product** collects all such ordered pairs.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Cartesian Product',
        body: [
          String.raw`The **Cartesian product** $A \times B$ is the set of all ordered pairs $(a, b)$ whose first coordinate comes from $A$ and whose second comes from $B$.`,
          String.raw`In general, for nonempty sets with $A \neq B$, we have $A \times B \neq B \times A$: the product is not commutative. For finite sets, $s(A \times B) = s(A) \cdot s(B)$. In particular, $\mathbb{R} \times \mathbb{R} = \mathbb{R}^2$ is the coordinate plane.`,
        ],
        latex: String.raw`A \times B = \{(a, b) : a \in A \text{ and } b \in B\}`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Common Pitfall: Confusing Membership with Inclusion',
        body: [
          String.raw`In $A = \{1, 2, \{3\}\}$, the number $3$ is not an element of $A$; the singleton set $\{3\}$ sits inside $A$ as a single element. Thus $\{3\} \in A$ is true, whereas $\{3\} \subset A$ is false.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch0-t1-ex-01',
        title: 'Proving a Difference and Complement Identity',
        problem: String.raw`For any subsets $A, B \subset E$, prove that $A' - B' = B \setminus A$.`,
        steps: [
          String.raw`To prove set equality, show that belonging to the left side is equivalent ($\iff$) to belonging to the right side for an arbitrary $x \in E$.`,
          String.raw`Apply the definition of difference: $x \in A' - B' \iff x \in A' \text{ and } x \notin B'$.`,
          String.raw`Use the definition of complement ($x \in A' \iff x \notin A$ and $x \notin B' \iff x \in B$): this becomes $x \notin A \text{ and } x \in B$.`,
          String.raw`Use commutativity of "and": $x \in B \text{ and } x \notin A$.`,
          String.raw`Return to the definition of difference: this is precisely $x \in B \setminus A$.`,
        ],
        finalAnswer: String.raw`Since $x \in A' - B' \iff x \in B \setminus A$ for every $x \in E$, we conclude $A' - B' = B \setminus A$.`,
      },
      {
        id: 'ch0-t1-ex-02',
        title: 'Cartesian Product with Intersection and Union',
        problem: String.raw`Given $A = \{1, 2, 3\}$, $B = \{2, 4\}$, and $C = \{4, 5\}$, find $(A \cap B) \times (B \cup C)$ and its cardinality.`,
        steps: [
          String.raw`By the definition of intersection, collect common elements: $A \cap B = \{2\}$, so $s(A \cap B) = 1$.`,
          String.raw`By the definition of union, combine elements without duplicates: $B \cup C = \{2, 4, 5\}$, so $s(B \cup C) = 3$.`,
          String.raw`Form all ordered pairs with first coordinate in $A \cap B$ and second coordinate in $B \cup C$: $\{(2, 2), (2, 4), (2, 5)\}$.`,
          String.raw`Verify via the cardinality rule: $s((A \cap B) \times (B \cup C)) = s(A \cap B) \cdot s(B \cup C) = 1 \cdot 3 = 3$.`,
        ],
        finalAnswer: String.raw`$(A \cap B) \times (B \cup C) = \{(2, 2), (2, 4), (2, 5)\}$, with cardinality $3$.`,
      },
      {
        id: 'ch0-t1-ex-03',
        title: 'Three-Set Inclusion–Exclusion Problem',
        problem: String.raw`In a class of $40$ students, $22$ take Math ($M$), $18$ take Physics ($F$), and $15$ take Chemistry ($K$). If $8$ take $M \cap F$, $6$ take $M \cap K$, $5$ take $F \cap K$, and $2$ take all three courses, how many students take none of the three?`,
        steps: [
          String.raw`Students taking at least one course form $M \cup F \cup K$. Write the three-set inclusion–exclusion formula: $s(M \cup F \cup K) = s(M) + s(F) + s(K) - s(M \cap F) - s(M \cap K) - s(F \cap K) + s(M \cap F \cap K)$.`,
          String.raw`Substitute the given counts: $s(M \cup F \cup K) = 22 + 18 + 15 - 8 - 6 - 5 + 2$.`,
          String.raw`Evaluate step by step: $22 + 18 + 15 = 55$, pairwise overlaps sum to $8 + 6 + 5 = 19$, so $55 - 19 + 2 = 38$.`,
          String.raw`By the complement rule, the number taking none is $s((M \cup F \cup K)') = 40 - 38 = 2$.`,
        ],
        finalAnswer: String.raw`$2$ students take none of the three courses.`,
      },
    ],
    tryIt: [
      {
        id: 'ch0-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`For $A = \{x \in \mathbb{Z} : -2 \le x < 3\}$ and $B = \{0, 2, 4\}$, list $A \setminus B$ and $A \cap B$.`,
        hint: String.raw`First list the integers in $A$ starting at $-2$ and stopping before $3$.`,
        answer: String.raw`$A \setminus B = \{-2, -1, 1\}$ and $A \cap B = \{0, 2\}$.`,
        steps: [
          String.raw`From $x \in \mathbb{Z}$ and $-2 \le x < 3$, we get $A = \{-2, -1, 0, 1, 2\}$.`,
          String.raw`Common elements give the intersection: $A \cap B = \{0, 2\}$.`,
          String.raw`Elements in $A$ that are not in $B$ give the difference: $A \setminus B = \{-2, -1, 1\}$.`,
        ],
      },
      {
        id: 'ch0-t1-try-02',
        difficulty: 'Orta',
        prompt: String.raw`For subsets $A, B \subset E$, prove the equivalence $A \cap B = \varnothing \iff B \subset A'$.`,
        hint: String.raw`Prove both directions: for ($\Rightarrow$), take an arbitrary $x \in B$ and show $x \in A'$.`,
        answer: String.raw`Both implications follow directly from the definitions, so the equivalence holds.`,
        steps: [
          String.raw`($\Rightarrow$) Assume $A \cap B = \varnothing$. Take any $x \in B$. Since $A$ and $B$ share no elements, $x \notin A$, which means $x \in A'$. Hence $B \subset A'$.`,
          String.raw`($\Leftarrow$) Assume $B \subset A'$. If $A \cap B \neq \varnothing$, there would exist some $x$ with $x \in A$ and $x \in B$. Since $B \subset A'$, we would have $x \in A'$, i.e., $x \notin A$, a contradiction. Therefore $A \cap B = \varnothing$.`,
        ],
      },
      {
        id: 'ch0-t1-try-03',
        difficulty: 'İleri',
        prompt: String.raw`Given nonempty sets $A, B, C$ with $s(A) = 4$, $s(B \setminus C) = 3$, and $s(B \cap C) = 2$, use $(A \times B) \cap (A \times C) = A \times (B \cap C)$ to find $s(A \times B)$ and $s((A \times B) \setminus (A \times C))$.`,
        hint: String.raw`First obtain $s(B)$ from the disjoint union $B = (B \setminus C) \cup (B \cap C)$.`,
        answer: String.raw`$s(A \times B) = 20$ and $s((A \times B) \setminus (A \times C)) = 12$.`,
        steps: [
          String.raw`Because $B \setminus C$ and $B \cap C$ are disjoint with union $B$, we have $s(B) = 3 + 2 = 5$.`,
          String.raw`Cardinality of Cartesian product: $s(A \times B) = s(A) \cdot s(B) = 4 \cdot 5 = 20$.`,
          String.raw`Using $(A \times B) \cap (A \times C) = A \times (B \cap C)$, the overlap has size $s(A) \cdot s(B \cap C) = 4 \cdot 2 = 8$.`,
          String.raw`Subtract the overlap: $s((A \times B) \setminus (A \times C)) = 20 - 8 = 12$.`,
        ],
      },
    ],
  },
  {
    id: 'ch0-t2',
    chapterId: 'ch0',
    number: '0.2',
    title: 'Numbers, Intervals, Absolute Value, and Floor',
    shortSummary: 'Real numbers, interval types, neighborhoods, absolute value inequalities, and the floor function.',
    pdfPages: 'Book pp. 4–9, 12–13',
    blocks: [
      {
        type: 'heading',
        text: 'Why Were Rational Numbers Not Enough?',
      },
      {
        type: 'paragraph',
        text: String.raw`Counting requires the **natural numbers** ($\mathbb{N} = \{0, 1, 2, \dots\}$; some courses start at $1$), tracking debt and direction requires the **integers** ($\mathbb{Z} = \{\dots, -2, -1, 0, 1, 2, \dots\}$), and sharing ratios requires the **rational numbers** ($\mathbb{Q} = \{p/q : p, q \in \mathbb{Z},\; q \neq 0\}$). Yet can we write the diagonal $\sqrt{2}$ of a unit square as a fraction of integers? No. The **irrational numbers** fill these gaps on the number line, and combining rationals with irrationals yields the **real numbers** $\mathbb{R}$, the stage on which all of calculus unfolds.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: String.raw`Proof: $\sqrt{2}$ Is Irrational`,
        body: [
          String.raw`**Proof by contradiction:** Suppose for the sake of contradiction that $\sqrt{2}$ is rational. Then we may write $\sqrt{2} = p/q$ in lowest terms, where $p, q \in \mathbb{Z}$, $q \neq 0$, and $\gcd(p, q) = 1$.`,
          String.raw`1. Square both sides and clear denominators: $p^2 = 2q^2$, which shows $p^2$ is even.`,
          String.raw`2. The square of any odd integer $(2k+1)$ is $4k^2 + 4k + 1$, which is odd. Therefore $p$ itself must be even, so write $p = 2m$ for some $m \in \mathbb{Z}$.`,
          String.raw`3. Substitute into $p^2 = 2q^2$: $(2m)^2 = 2q^2 \Rightarrow 4m^2 = 2q^2 \Rightarrow q^2 = 2m^2$. By the same reasoning, $q$ must also be even.`,
          String.raw`4. **Contradiction:** Both $p$ and $q$ are divisible by $2$, contradicting $\gcd(p, q) = 1$. Hence our assumption fails and $\sqrt{2} \notin \mathbb{Q}$.`,
        ],
      },
      {
        type: 'heading',
        text: 'Order Properties of Real Numbers',
      },
      {
        type: 'paragraph',
        text: String.raw`The great advantage of real numbers is that any two of them can be placed strictly to the left or right of one another on the number line. How addition and multiplication interact with order justifies every algebraic step in solving inequalities.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Fundamental Order Laws',
        body: [
          String.raw`**Transitivity:** If $a < b$ and $b < c$, then $a < c$.`,
          String.raw`**Translation:** If $a < b$, then $a + c < b + c$ for every $c \in \mathbb{R}$.`,
          String.raw`**Positive vs. negative scaling:** For $c > 0$, $a < b \implies ac < bc$; for $c < 0$, the inequality reverses: $a < b \implies ac > bc$.`,
          String.raw`**Reciprocals:** If $a$ and $b$ have the same sign ($ab > 0$), then $a < b \implies 1/a > 1/b$. With opposite signs it does not reverse ($-2 < 3$ yet $-1/2 < 1/3$).`,
        ],
      },
      {
        type: 'heading',
        text: 'Intervals and Neighborhoods',
      },
      {
        type: 'paragraph',
        text: String.raw`Unbroken pieces of the real line are called **intervals**. Square brackets $[ \; ]$ include endpoints while round parentheses $( \; )$ exclude them. Because $\pm\infty$ are not real numbers, we always place a round parenthesis on the infinity side.`,
      },
      {
        type: 'table',
        headers: ['Interval Type', 'Notation', 'Set-Builder Definition', 'Endpoints'],
        rows: [
          ['Open interval', String.raw`$(a, b)$`, String.raw`$\{x \in \mathbb{R} : a < x < b\}$`, 'Both excluded'],
          ['Closed interval', String.raw`$[a, b]$`, String.raw`$\{x \in \mathbb{R} : a \le x \le b\}$`, 'Both included'],
          ['Half-open interval', String.raw`$[a, b)$`, String.raw`$\{x \in \mathbb{R} : a \le x < b\}$`, String.raw`$a$ included, $b$ excluded`],
          ['Half-open interval', String.raw`$(a, b]$`, String.raw`$\{x \in \mathbb{R} : a < x \le b\}$`, String.raw`$a$ excluded, $b$ included`],
          ['Unbounded ray', String.raw`$(a, \infty)$`, String.raw`$\{x \in \mathbb{R} : x > a\}$`, String.raw`$a$ excluded`],
          ['Entire real line', String.raw`$(-\infty, \infty)$`, String.raw`$\mathbb{R}$`, 'Unbounded'],
        ],
        caption: 'Standard interval notations used throughout calculus ($a < b$).',
      },
      {
        type: 'paragraph',
        text: String.raw`In Chapter 2, limits will require a rigorous version of "$x$ is sufficiently close to $a$." That language is the **neighborhood**: for $a \in \mathbb{R}$ and $\varepsilon > 0$, the set of all points within distance $\varepsilon$ of $a$ is the **$\varepsilon$-neighborhood** $(a - \varepsilon, a + \varepsilon)$. Removing the center $a$ itself gives the **punctured neighborhood** $N_\varepsilon^*(a) = (a - \varepsilon, a + \varepsilon) \setminus \{a\}$.`,
      },
      {
        type: 'heading',
        text: 'Absolute Value: Distance on the Number Line',
      },
      {
        type: 'paragraph',
        text: String.raw`The absolute value $|a|$ is not merely a trick for erasing minus signs; geometrically it measures the **distance** from $a$ to $0$. More generally, $|x - a|$ measures the distance between $x$ and $a$. Thus the inequality $|x - a| < \varepsilon$ translates directly into "$x$ lies in the $\varepsilon$-neighborhood of $a$."`,
      },
      {
        type: 'diagram',
        diagramId: 'abs-neighborhood',
        caption: String.raw`Number-line interpretation of $|x - a| < \varepsilon$ as the open neighborhood centered at $a$ with radius $\varepsilon$.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Piecewise Definition of Absolute Value',
        body: [
          String.raw`For every $a \in \mathbb{R}$, $|a|$ returns a nonnegative distance. Notice that when $a < 0$, the expression $-a$ is positive; the minus sign means "opposite," not "negative."`,
        ],
        latex: String.raw`|a| = \begin{cases} a, & a \ge 0 \\ -a, & a < 0 \end{cases}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Properties of Absolute Value and Proof of the Triangle Inequality',
        body: [
          String.raw`For all $a, b \in \mathbb{R}$ and $r > 0$: (1) $|a| \ge 0$ and $|a| = 0 \iff a = 0$; (2) $|-a| = |a|$; (3) $|ab| = |a||b|$ and $|a/b| = |a|/|b|$ ($b \neq 0$); (4) $|x| < r \iff -r < x < r$ and $|x| > r \iff x < -r \text{ or } x > r$.`,
          String.raw`**Triangle inequality:** $|a + b| \le |a| + |b|$. **Proof:** By definition, $-|a| \le a \le |a|$ and $-|b| \le b \le |b|$. Adding these two chains yields $-(|a| + |b|) \le a + b \le |a| + |b|$. By property (4), this gives $|a + b| \le |a| + |b|$. Equality holds exactly when $ab \ge 0$.`,
          String.raw`**Reverse triangle inequality:** $||a| - |b|| \le |a - b|$. **Proof:** Write $a = (a - b) + b$ and apply the triangle inequality: $|a| \le |a - b| + |b| \implies |a| - |b| \le |a - b|$. Swapping roles gives $|b| - |a| \le |b - a| = |a - b|$. Combining both bounds yields $||a| - |b|| \le |a - b|$ (replacing $b$ with $-b$ gives $||a| - |b|| \le |a + b|$).`,
        ],
      },
      {
        type: 'heading',
        text: 'The Floor (Greatest-Integer) Function',
      },
      {
        type: 'paragraph',
        text: String.raw`Given any real number $x$, the largest integer not exceeding $x$ (i.e., equal to $x$ or immediately to its left on the number line) is called the **floor** of $x$, written $[\![x]\!]$. For positive numbers it feels like dropping the decimal part ($[\![3.6]\!] = 3$), but for negative numbers remember to round **left**: the greatest integer less than or equal to $-2.3$ is $-3$, not $-2$.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Floor Definition and Fundamental Inequality',
        body: [
          String.raw`For each $x \in \mathbb{R}$, $n = [\![x]\!]$ is the unique integer satisfying $n \le x < n + 1$. Equivalently, $x - 1 < [\![x]\!] \le x$.`,
          String.raw`Examples: $[\![4]\!] = 4$, $[\![2.99]\!] = 2$, $[\![0]\!] = 0$, $[\![-0.1]\!] = -1$, $[\![-3.6]\!] = -4$.`,
        ],
        latex: String.raw`[\![x]\!] = n \iff n \in \mathbb{Z} \text{ and } n \le x < n + 1`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Multiplicative Factors Do Not Pull Out of the Floor',
        body: [
          String.raw`A frequent mistake is assuming $n \cdot [\![a]\!] = [\![n \cdot a]\!]$. Check the counterexample $a = 3.6$ and $n = 4$: we get $4[\![3.6]\!] = 4 \cdot 3 = 12$, whereas $[\![4 \cdot 3.6]\!] = [\![14.4]\!] = 14$. Coefficients inside the floor cannot be factored out.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Key Properties of the Floor Function',
        body: [
          String.raw`1. **Integer shift:** For every $a \in \mathbb{R}$ and $m \in \mathbb{Z}$, $[\![a + m]\!] = [\![a]\!] + m$. (Adding an integer leaves the fractional part unchanged, so $m$ moves safely outside.)`,
          String.raw`2. **Superadditivity:** For every $a, b \in \mathbb{R}$, $[\![a + b]\!] \ge [\![a]\!] + [\![b]\!]$. (When the two fractional parts sum to $1$ or more, an extra integer appears.)`,
        ],
        latex: String.raw`\begin{aligned} [\![a + m]\!] &= [\![a]\!] + m \quad (m \in \mathbb{Z}) \\ [\![a + b]\!] &\ge [\![a]\!] + [\![b]\!] \quad (a, b \in \mathbb{R}) \end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`When solving a floor inequality such as $[\![u]\!] \le k$ for an integer $k$, recall that the floor stays at most $k$ for all $u$ strictly below $k + 1$: $[\![u]\!] \le k \iff u < k + 1$. Likewise, $[\![u]\!] < k$ (i.e., $[\![u]\!] \le k - 1$) reduces to $u < k$.`,
      },
    ],
    workedExamples: [
      {
        id: 'ch0-t2-ex-01',
        title: 'Equation with Two Absolute Values (Case Splitting)',
        problem: String.raw`Find the solution set of $|x - 1| + |x + 2| = 5$.`,
        steps: [
          String.raw`Find the critical points where each expression inside absolute value vanishes: $x = 1$ and $x = -2$. These split $\mathbb{R}$ into three intervals: $(-\infty, -2)$, $[-2, 1)$, and $[1, \infty)$.`,
          String.raw`**Case 1 ($x < -2$):** Both expressions are negative, so negate both: $-(x - 1) - (x + 2) = 5 \implies -2x - 1 = 5 \implies -2x = 6 \implies x = -3$. Since $-3 < -2$, this solution is valid.`,
          String.raw`**Case 2 ($-2 \le x < 1$):** Here $x - 1 < 0$ and $x + 2 \ge 0$, giving $-(x - 1) + (x + 2) = 5 \implies 3 = 5$, impossible. No solution in this interval. (Geometrically, the distance between $-2$ and $1$ is $3$, so the sum cannot reach $5$.)`,
          String.raw`**Case 3 ($x \ge 1$):** Both expressions are nonnegative, so $(x - 1) + (x + 2) = 5 \implies 2x + 1 = 5 \implies 2x = 4 \implies x = 2$. Since $2 \ge 1$, this solution is valid.`,
        ],
        finalAnswer: String.raw`The solution set is $\{-3, 2\}$.`,
      },
      {
        id: 'ch0-t2-ex-02',
        title: 'Absolute Value Inequality via Distance and Squaring',
        problem: String.raw`Solve the inequality $|x - 2| < |x|$ for $x \in \mathbb{R}$.`,
        steps: [
          String.raw`Both sides are nonnegative, so squaring preserves equivalence: $(x - 2)^2 < x^2$.`,
          String.raw`Expand the square: $x^2 - 4x + 4 < x^2$.`,
          String.raw`Subtract $x^2$ from both sides: $-4x + 4 < 0 \implies 4 < 4x$.`,
          String.raw`Divide by the positive number $4$: $1 < x$. (Geometric check: points closer to $2$ than to $0$ lie to the right of their midpoint $1$.)`,
        ],
        finalAnswer: String.raw`The solution set is the interval $(1, \infty)$.`,
      },
      {
        id: 'ch0-t2-ex-03',
        title: 'Inequality Involving the Floor Function',
        problem: String.raw`Find the solution set of $[\![2x + 3]\!] \le 8$.`,
        steps: [
          String.raw`Apply the integer-shift property ($[\![a + m]\!] = [\![a]\!] + m$): $[\![2x]\!] + 3 \le 8$.`,
          String.raw`Subtract $3$ from both sides: $[\![2x]\!] \le 5$.`,
          String.raw`Use the equivalence $[\![u]\!] \le k \iff u < k + 1$ for $k = 5 \in \mathbb{Z}$: $2x < 6$.`,
          String.raw`Divide by $2 > 0$: $x < 3$.`,
        ],
        finalAnswer: String.raw`The solution set is $(-\infty, 3)$.`,
      },
      {
        id: 'ch0-t2-ex-04',
        title: 'Bounding Differences and Products from Neighborhoods',
        problem: String.raw`Suppose $|a + 2| < 1$ and $|b - 3| < 2$. Determine the open intervals containing $a - b$ and $ab$.`,
        steps: [
          String.raw`Unwrap each absolute value inequality: $-1 < a + 2 < 1 \implies -3 < a < -1$ and $-2 < b - 3 < 2 \implies 1 < b < 5$.`,
          String.raw`For $a - b$, multiply the bounds on $b$ by $-1$ (reversing direction): $-5 < -b < -1$.`,
          String.raw`Add the inequalities for $a$ and $-b$: $-8 < a - b < -2$.`,
          String.raw`For $ab$, note that $a < 0$ and $b > 0$, so work with magnitudes: $1 < |a| < 3$ and $1 < |b| < 5$. Multiplying positive bounds gives $1 < |ab| < 15$. Since $ab < 0$, we obtain $-15 < ab < -1$.`,
        ],
        finalAnswer: String.raw`$a - b \in (-8, -2)$ and $ab \in (-15, -1)$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch0-t2-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Write the $2$-neighborhood of $1$ and the $\frac{1}{10}$-neighborhood of $2$ both as open intervals and as absolute value inequalities.`,
        hint: String.raw`The $\varepsilon$-neighborhood of $a$ is $|x - a| < \varepsilon \iff (a - \varepsilon, a + \varepsilon)$.`,
        answer: String.raw`$|x - 1| < 2 \iff (-1, 3)$ and $|x - 2| < \frac{1}{10} \iff \left(\frac{19}{10}, \frac{21}{10}\right)$.`,
        steps: [
          String.raw`For $a = 1, \varepsilon = 2$: $|x - 1| < 2 \iff 1 - 2 < x < 1 + 2 \iff (-1, 3)$.`,
          String.raw`For $a = 2, \varepsilon = \frac{1}{10}$: $|x - 2| < \frac{1}{10} \iff 2 - \frac{1}{10} < x < 2 + \frac{1}{10} \iff \left(\frac{19}{10}, \frac{21}{10}\right)$.`,
        ],
      },
      {
        id: 'ch0-t2-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Find the solution sets of $|3x - 1| = 3x - 1$ and $|2x - 4| = 4 - 2x$.`,
        hint: String.raw`Use $|u| = u \iff u \ge 0$ and $|u| = -u \iff u \le 0$.`,
        answer: String.raw`$\left[\frac{1}{3}, \infty\right)$ for the first equation, and $(-\infty, 2]$ for the second.`,
        steps: [
          String.raw`By definition, $|3x - 1| = 3x - 1 \iff 3x - 1 \ge 0 \iff x \ge \frac{1}{3}$, i.e., $\left[\frac{1}{3}, \infty\right)$.`,
          String.raw`Similarly, $|2x - 4| = -(2x - 4) \iff 2x - 4 \le 0 \iff x \le 2$, i.e., $(-\infty, 2]$.`,
        ],
      },
      {
        id: 'ch0-t2-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Find the solution set of $[\![x + 3]\!] = 2[\![x]\!] - 3$.`,
        hint: String.raw`Pull the integer $3$ out of the floor, solve for $[\![x]\!]$, then convert to $n \le x < n + 1$.`,
        answer: String.raw`The solution set is $[6, 7)$.`,
        steps: [
          String.raw`Apply the integer-shift rule: $[\![x]\!] + 3 = 2[\![x]\!] - 3$.`,
          String.raw`Collect like terms: $[\![x]\!] = 6$.`,
          String.raw`Convert using the floor definition ($n \le x < n + 1$): $6 \le x < 7$.`,
        ],
      },
      {
        id: 'ch0-t2-try-04',
        difficulty: 'İleri',
        prompt: String.raw`For $0 < a < b$, prove the AM–GM chain $a < \sqrt{ab} < \frac{a + b}{2}$.`,
        hint: String.raw`For the right inequality, expand $(\sqrt{b} - \sqrt{a})^2 > 0$.`,
        answer: String.raw`Both inequalities follow directly from positivity and order properties.`,
        steps: [
          String.raw`For the left side, multiply $0 < a < b$ by $a > 0$: $a^2 < ab$. Taking positive square roots preserves order: $a < \sqrt{ab}$.`,
          String.raw`For the right side, since $a \neq b$ and $a, b > 0$, we have $\sqrt{b} - \sqrt{a} \neq 0$, hence $(\sqrt{b} - \sqrt{a})^2 > 0$.`,
          String.raw`Expand: $b - 2\sqrt{ab} + a > 0 \implies a + b > 2\sqrt{ab}$.`,
          String.raw`Divide by $2 > 0$: $\sqrt{ab} < \frac{a + b}{2}$. Combining yields $a < \sqrt{ab} < \frac{a + b}{2}$.`,
        ],
      },
    ],
  },
  {
    id: 'ch0-t3',
    chapterId: 'ch0',
    number: '0.3',
    title: 'Exponents and Radicals',
    shortSummary: 'Exponent laws, properties of radicals, rationalizing denominators, and algebraic identities.',
    pdfPages: 'Book pp. 9–11, 13',
    blocks: [
      {
        type: 'heading',
        text: 'Why Are Exponents and Radicals the Same Language in Calculus?',
      },
      {
        type: 'paragraph',
        text: String.raw`At first glance $\sqrt[3]{x^2}$ and $\frac{1}{x^5}$ look very different. Yet differentiation and integration rules handle them in one unified form: $x^{2/3}$ and $x^{-5}$. Likewise, when evaluating limits, we routinely eliminate $0/0$ forms like $\frac{\sqrt{x} - 2}{x - 4}$ by rationalizing with a **conjugate**. Mastering exponents and radicals gives you algebraic fluency across the entire course.`,
      },
      {
        type: 'heading',
        text: 'Positive, Zero, and Negative Integer Exponents',
      },
      {
        type: 'paragraph',
        text: String.raw`For a positive integer $n$, $a^n$ denotes the product of $n$ copies of $a$. Are $a^0 = 1$ and $a^{-n} = 1/a^n$ arbitrary conventions? Not at all: if we want $a^m / a^n = a^{m-n}$ to keep holding for $a \neq 0$, setting $m = n$ forces $1 = a^n/a^n = a^0$, and setting $m = 0$ forces $1/a^n = a^0/a^n = a^{-n}$.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Fundamental Laws of Exponents',
        body: [
          String.raw`For positive real numbers $a, b$ and exponents $m, n \in \mathbb{Z}$ (or $r, s \in \mathbb{Q}$), the four laws below hold unconditionally. (The expression $0^0$ is indeterminate and left undefined here.)`,
        ],
        latex: String.raw`\begin{aligned} a^m \cdot a^n &= a^{m+n}, & \frac{a^m}{a^n} &= a^{m-n} \quad (a \neq 0) \\ (a^m)^n &= a^{mn}, & (ab)^n &= a^n b^n \end{aligned}`,
      },
      {
        type: 'heading',
        text: 'Principal $n$-th Roots and the Even-Index Warning',
      },
      {
        type: 'paragraph',
        text: String.raw`For $a \ge 0$ and a positive integer $n$, there is a **unique nonnegative** real number whose $n$-th power equals $a$, denoted $\sqrt[n]{a}$. Even though $(-2)^2 = 4$, the symbol $\sqrt{4}$ always denotes $+2$, never $-2$, because the radical sign picks the principal (nonnegative) root.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: String.raw`Classic Trap: $\sqrt{x^2}$ Is Not Always $x$`,
        body: [
          String.raw`For $x = -3$, we get $\sqrt{(-3)^2} = \sqrt{9} = 3 = |-3|$. Therefore, whenever $n$ is even, we must write $\sqrt[n]{a^n} = |a|$. When $n$ is odd, negative numbers have a unique real root (e.g., $\sqrt[3]{-8} = -2$), and $\sqrt[n]{a^n} = a$ holds for all $a \in \mathbb{R}$.`,
        ],
        latex: String.raw`\sqrt[n]{a^n} = \begin{cases} |a|, & n \text{ even} \\ a, & n \text{ odd} \end{cases}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Properties of Radicals',
        body: [
          String.raw`For $a, b \in \mathbb{R}^+$ and $m, n \in \mathbb{N}^+$, radicals combine cleanly across products, quotients, and nested roots. Be careful with sums: in general $\sqrt{a + b} \neq \sqrt{a} + \sqrt{b}$ (for instance, $\sqrt{9 + 16} = 5 \neq 3 + 4 = 7$).`,
        ],
        latex: String.raw`\begin{aligned} (\sqrt[n]{a})^n &= a, & \sqrt[n]{ab} &= \sqrt[n]{a}\,\sqrt[n]{b} \\ \sqrt[n]{\frac{a}{b}} &= \frac{\sqrt[n]{a}}{\sqrt[n]{b}} \;\;(b \neq 0), & \sqrt[m]{\sqrt[n]{a}} &= \sqrt[mn]{a} \end{aligned}`,
      },
      {
        type: 'heading',
        text: 'Rational Exponents and Order',
      },
      {
        type: 'paragraph',
        text: String.raw`For $a > 0$ and a rational number $r = m/n$ ($n \in \mathbb{N}^+$, $m \in \mathbb{Z}$), we define $a^{m/n} = \sqrt[n]{a^m} = (\sqrt[n]{a})^m$. Taking the root first keeps numbers small: $8^{5/3} = (\sqrt[3]{8})^5 = 2^5 = 32$ is far quicker than evaluating $\sqrt[3]{32768}$.`,
      },
      {
        type: 'paragraph',
        text: String.raw`To see why square roots preserve order, let $0 < a < b$ and set $A = \sqrt{a} > 0$, $B = \sqrt{b} > 0$. Then $B^2 - A^2 = (B - A)(B + A) = b - a > 0$. Because $B + A > 0$, we must have $B - A > 0$, i.e., $\sqrt{a} < \sqrt{b}$.`,
      },
      {
        type: 'heading',
        text: 'Rationalizing Denominators and Algebraic Identities',
      },
      {
        type: 'paragraph',
        text: String.raw`Radicals in a denominator complicate both simplification and limits. Multiplying numerator and denominator by the **conjugate** via the difference-of-squares or difference-of-cubes identity clears the radical cleanly.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned} (A - B)(A + B) &= A^2 - B^2 \quad \text{(square-root conjugate)} \\ (A - B)(A^2 + AB + B^2) &= A^3 - B^3 \quad \text{(cube-root conjugate)} \\ (A + B)(A^2 - AB + B^2) &= A^3 + B^3 \end{aligned}`,
        caption: 'Factoring identities used for rationalizing denominators and clearing $0/0$ limits.',
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Comparing Powers When $0 < a < 1$',
        body: [
          String.raw`For $a > 1$, higher powers grow larger ($a < a^2 < a^3$). For $0 < a < 1$, the chain reverses: multiplying a fraction between $0$ and $1$ by itself shrinks it toward zero ($a^3 < a^2 < a < \sqrt{a} < 1$). This distinction shows up constantly in comparison arguments and limits.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch0-t3-ex-01',
        title: 'Simplifying Rational Exponents',
        problem: String.raw`Evaluate $(32)^{-4/5} \cdot (16)^{3/4}$.`,
        steps: [
          String.raw`Rewrite both bases as powers of the common base $2$: $32 = 2^5$ and $16 = 2^4$.`,
          String.raw`Apply the power-of-a-power law ($(a^m)^n = a^{mn}$): $(2^5)^{-4/5} \cdot (2^4)^{3/4} = 2^{-4} \cdot 2^3$.`,
          String.raw`Apply the product law ($a^m a^n = a^{m+n}$): $2^{-4 + 3} = 2^{-1}$.`,
          String.raw`Use the definition of negative exponent: $2^{-1} = \frac{1}{2}$.`,
        ],
        finalAnswer: String.raw`$\frac{1}{2}$.`,
      },
      {
        id: 'ch0-t3-ex-02',
        title: 'Rationalizing with a Conjugate',
        problem: String.raw`Rationalize and simplify $\dfrac{6}{\sqrt{5} - \sqrt{2}} - \sqrt{8}$.`,
        steps: [
          String.raw`Multiply top and bottom of the first term by the conjugate $\sqrt{5} + \sqrt{2}$: $\dfrac{6(\sqrt{5} + \sqrt{2})}{(\sqrt{5} - \sqrt{2})(\sqrt{5} + \sqrt{2})}$.`,
          String.raw`Apply the difference of squares in the denominator: $(\sqrt{5})^2 - (\sqrt{2})^2 = 5 - 2 = 3$.`,
          String.raw`Simplify: $\dfrac{6(\sqrt{5} + \sqrt{2})}{3} = 2\sqrt{5} + 2\sqrt{2}$.`,
          String.raw`Rewrite $\sqrt{8} = \sqrt{4 \cdot 2} = 2\sqrt{2}$ and subtract: $(2\sqrt{5} + 2\sqrt{2}) - 2\sqrt{2} = 2\sqrt{5}$.`,
        ],
        finalAnswer: String.raw`$2\sqrt{5}$.`,
      },
      {
        id: 'ch0-t3-ex-03',
        title: 'Even-Index Radical with a Variable',
        problem: String.raw`For $-2 < x < 3$, simplify $\sqrt{x^2 + 4x + 4} + \sqrt{x^2 - 6x + 9}$.`,
        steps: [
          String.raw`Recognize both radicands as perfect squares: $x^2 + 4x + 4 = (x + 2)^2$ and $x^2 - 6x + 9 = (x - 3)^2$.`,
          String.raw`Apply the even-root rule ($\sqrt{u^2} = |u|$): $|x + 2| + |x - 3|$.`,
          String.raw`Check signs on $-2 < x < 3$: we have $x + 2 > 0$ and $x - 3 < 0$.`,
          String.raw`Remove the absolute values according to sign: $(x + 2) + (-(x - 3)) = x + 2 - x + 3 = 5$.`,
        ],
        finalAnswer: String.raw`$5$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch0-t3-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Compute $\sqrt[3]{-0.027} + 27^{2/3} - 9^{-1/2}$.`,
        hint: String.raw`Use $-0.027 = (-0.3)^3$, $27 = 3^3$, and $9 = 3^2$.`,
        answer: String.raw`$\frac{251}{30}$ (or $8.3\overline{6}$).`,
        steps: [
          String.raw`Odd-root rule: $\sqrt[3]{-0.027} = -0.3 = -\frac{3}{10}$.`,
          String.raw`Rational exponent: $27^{2/3} = (\sqrt[3]{27})^2 = 3^2 = 9$.`,
          String.raw`Negative rational exponent: $9^{-1/2} = \frac{1}{\sqrt{9}} = \frac{1}{3}$.`,
          String.raw`Combine over the common denominator $30$: $-\frac{9}{30} + \frac{270}{30} - \frac{10}{30} = \frac{251}{30}$.`,
        ],
      },
      {
        id: 'ch0-t3-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Simplify $\sqrt{\sqrt{12} - \sqrt{3}}$ into a single radical.`,
        hint: String.raw`Rewrite $\sqrt{12} = 2\sqrt{3}$, subtract inside, then combine the nested roots.`,
        answer: String.raw`$\sqrt[4]{3}$ (or $3^{1/4}$).`,
        steps: [
          String.raw`Since $\sqrt{12} = \sqrt{4 \cdot 3} = 2\sqrt{3}$, the inside simplifies to $2\sqrt{3} - \sqrt{3} = \sqrt{3}$.`,
          String.raw`The expression becomes $\sqrt{\sqrt{3}}$.`,
          String.raw`Apply the nested-root law ($\sqrt[m]{\sqrt[n]{a}} = \sqrt[mn]{a}$): $\sqrt[2 \cdot 2]{3} = \sqrt[4]{3}$.`,
        ],
      },
      {
        id: 'ch0-t3-try-03',
        difficulty: 'İleri',
        prompt: String.raw`For $x > 0$ and $x \neq 8$, simplify $\dfrac{x - 8}{\sqrt[3]{x} - 2}$ so that no radical remains in the denominator.`,
        hint: String.raw`Set $A = \sqrt[3]{x}$ and $B = 2$ and apply $A^3 - B^3 = (A - B)(A^2 + AB + B^2)$.`,
        answer: String.raw`$\sqrt[3]{x^2} + 2\sqrt[3]{x} + 4$.`,
        steps: [
          String.raw`Write $x = (\sqrt[3]{x})^3$ and $8 = 2^3$, then factor the numerator as a difference of cubes: $x - 8 = (\sqrt[3]{x} - 2)((\sqrt[3]{x})^2 + 2\sqrt[3]{x} + 4)$.`,
          String.raw`Because $x \neq 8$, we have $\sqrt[3]{x} - 2 \neq 0$, so cancel the common factor.`,
          String.raw`The simplified result is $\sqrt[3]{x^2} + 2\sqrt[3]{x} + 4$.`,
        ],
      },
    ],
  },
  {
    id: 'ch0-t4',
    chapterId: 'ch0',
    number: '0.4',
    title: 'Quadratic Equations and Inequalities',
    shortSummary: 'Discriminant, Vieta formulas, sign charts, rational inequalities, and the rational root theorem.',
    pdfPages: 'Book pp. 14–18',
    blocks: [
      {
        type: 'heading',
        text: 'Why Is Sign Analysis So Central to Calculus?',
      },
      {
        type: 'paragraph',
        text: String.raw`Finding the domain of $\sqrt{x^2 - 5x + 6}$, determining where a function increases or decreases via its first derivative, and locating concavity changes via its second derivative all rely on one core skill: **determining the intervals where an algebraic expression is positive or negative**. That skill begins with quadratic equations.`,
      },
      {
        type: 'heading',
        text: 'Deriving the Quadratic Formula by Completing the Square',
      },
      {
        type: 'paragraph',
        text: String.raw`For $a \neq 0$, the most natural way to solve $ax^2 + bx + c = 0$ is to gather $x$ inside a single square. Following each step reveals exactly where the discriminant comes from:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned} ax^2 + bx + c &= 0 \\ x^2 + \frac{b}{a}x &= -\frac{c}{a} \quad \text{(divide by } a \neq 0\text{)} \\ x^2 + \frac{b}{a}x + \frac{b^2}{4a^2} &= \frac{b^2}{4a^2} - \frac{c}{a} \quad \text{(add half the } x\text{-coeff. squared)} \\ \left(x + \frac{b}{2a}\right)^2 &= \frac{b^2 - 4ac}{4a^2} \end{aligned}`,
        caption: 'Completing the square and the emergence of the discriminant.',
      },
      {
        type: 'paragraph',
        text: String.raw`The numerator on the right is called the **discriminant**, denoted $\Delta = b^2 - 4ac$. Because the left-hand side is the square of a real quantity, it cannot be negative; therefore the sign of $\Delta$ alone decides whether real roots exist. Taking square roots and isolating $x$ gives the quadratic formula.`,
      },
      {
        type: 'formula',
        latex: String.raw`x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}, \qquad \Delta = b^2 - 4ac`,
        caption: String.raw`The quadratic formula (real roots exist precisely when $\Delta \ge 0$).`,
      },
      {
        type: 'table',
        headers: ['Discriminant', 'Real Roots', 'Factorization over $\\mathbb{R}$', 'Parabola vs. $x$-axis'],
        rows: [
          [String.raw`$\Delta > 0$`, '2 distinct real roots', String.raw`$a(x - x_1)(x - x_2)$`, 'Crosses $x$-axis twice'],
          [String.raw`$\Delta = 0$`, '1 repeated (double) root', String.raw`$a(x - x_1)^2$`, 'Tangent to $x$-axis'],
          [String.raw`$\Delta < 0$`, 'No real roots', String.raw`Irreducible over $\mathbb{R}$`, String.raw`Never crosses (same sign as $a$)`],
        ],
        caption: 'Classification of quadratic roots and their geometric meaning.',
      },
      {
        type: 'heading',
        text: 'Root–Coefficient Relations (Vieta Formulas)',
      },
      {
        type: 'paragraph',
        text: String.raw`Expanding $ax^2 + bx + c = a(x - x_1)(x - x_2) = ax^2 - a(x_1 + x_2)x + ax_1 x_2$ and matching coefficients lets us find the sum and product of roots without ever computing the roots themselves:`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Vieta Formulas',
        body: [
          String.raw`If $x_1$ and $x_2$ are the roots of $ax^2 + bx + c = 0$ ($a \neq 0$), then their sum and product read directly off the coefficients (this holds for complex roots as well).`,
        ],
        latex: String.raw`x_1 + x_2 = -\frac{b}{a}, \qquad x_1 \cdot x_2 = \frac{c}{a}`,
      },
      {
        type: 'heading',
        text: 'The Logic Behind Sign Charts',
      },
      {
        type: 'paragraph',
        text: String.raw`Why can a polynomial or rational expression only change sign at its zeros or poles (denominator zeros)? Between any two consecutive critical points, the expression never equals zero and never breaks, so it cannot cross from positive to negative. Passing through a factor $(x - r)^k$, the sign **flips** if $k$ is **odd**, and **stays the same** if $k$ is **even** because an even power behaves like a nonnegative square.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Building a Sign Chart Step by Step',
        body: [
          String.raw`1. Move all terms to one side so the other side is $0$, and factor the numerator and denominator completely.`,
          String.raw`2. List all real zeros of the numerator and denominator along with their multiplicities in increasing order. Mark denominator zeros with a double line: they can **never** enter the solution set.`,
          String.raw`3. On the rightmost interval $(r_{\max}, \infty)$, determine the sign from the ratio of the leading coefficients of numerator and denominator.`,
          String.raw`4. Moving right to left, flip the sign across every odd-multiplicity root and keep the sign unchanged across every even-multiplicity root.`,
          String.raw`5. Collect the intervals matching the desired sign ($+$ or $-$) and include numerator roots only when the inequality is non-strict ($\le$ or $\ge$).`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Never Cross-Multiply by an Unknown in an Inequality',
        body: [
          String.raw`In $\frac{x + 1}{x - 2} > 1$, multiplying both sides by $(x - 2)$ is wrong because we do not know whether $x - 2$ is positive or negative (a negative factor reverses the inequality). Always bring $1$ to the left and combine fractions: $\frac{x + 1}{x - 2} - 1 = \frac{3}{x - 2} > 0 \implies x > 2$.`,
        ],
      },
      {
        type: 'heading',
        text: 'Higher-Degree Polynomials and the Gauss Rational Root Theorem',
      },
      {
        type: 'paragraph',
        text: String.raw`Before building a sign chart for a cubic or higher-degree polynomial, we need to factor it. Because general cubic formulas are unwieldy, we hunt for a rational root using the **Gauss (Rational Root) Theorem**, then divide by $(x - r)$ to drop the degree by one.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Gauss Rational Root Theorem',
        body: [
          String.raw`Suppose $P(x) = a_n x^n + a_{n-1} x^{n-1} + \dots + a_1 x + a_0$ has integer coefficients with $a_n \neq 0$ and $a_0 \neq 0$. If $p/q$ (in lowest terms, $q > 0$) is a rational root of $P(x)$, then $p$ divides the constant term $a_0$ and $q$ divides the leading coefficient $a_n$.`,
          String.raw`**Special case (Balcı, Theorem 0.7):** When the polynomial is monic ($a_n = 1$), we must have $q = 1$, so any rational root is actually an integer divisor of $a_0$.`,
        ],
        latex: String.raw`P\!\left(\frac{p}{q}\right) = 0 \implies p \mid a_0 \;\text{ and }\; q \mid a_n`,
      },
      {
        type: 'paragraph',
        text: String.raw`Keep the logical direction straight: the theorem does not promise every candidate is a root; it guarantees that if a rational root exists, it must appear in that list. If none of the candidates give $0$, the polynomial has no rational roots.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Strictly Positive Factors',
        body: [
          String.raw`A quadratic with $\Delta < 0$ and positive leading coefficient (such as $x^2 + x + 1$) is strictly positive for all $x \in \mathbb{R}$. It adds no critical points to the sign chart and never alters the sign of a product or quotient.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch0-t4-ex-01',
        title: 'Rational Inequality with a Double Root',
        problem: String.raw`Find the solution set of $\dfrac{(x - 1)^2(x + 3)}{x^2 - 4} \le 0$.`,
        steps: [
          String.raw`Factor the denominator via difference of squares: $\dfrac{(x - 1)^2(x + 3)}{(x - 2)(x + 2)} \le 0$.`,
          String.raw`List critical points with multiplicities: $x = -3$ (numerator, odd), $x = -2$ (denominator, odd), $x = 1$ (numerator, **even**), $x = 2$ (denominator, odd).`,
          String.raw`Leading coefficient ratio on $(2, \infty)$ is $(+)/(+) = +$. Reading right to left: $(2, \infty): +$; $(1, 2): -$; $(-2, 1): -$ (no flip at the double root $1$!); $(-3, -2): +$; $(-\infty, -3): -$.`,
          String.raw`Because the inequality is $\le 0$, include negative intervals and numerator zeros ($x = -3$ and $x = 1$), while excluding denominator zeros $-2$ and $2$.`,
          String.raw`Combine: $(-\infty, -3] \cup (-2, 1] \cup [1, 2) = (-\infty, -3] \cup (-2, 2)$.`,
        ],
        finalAnswer: String.raw`The solution set is $(-\infty, -3] \cup (-2, 2)$.`,
      },
      {
        id: 'ch0-t4-ex-02',
        title: 'Rational Inequality Without Cross-Multiplying',
        problem: String.raw`Solve $\dfrac{2x - 1}{x + 2} \ge 1$.`,
        steps: [
          String.raw`Move $1$ to the left instead of cross-multiplying: $\dfrac{2x - 1}{x + 2} - 1 \ge 0$.`,
          String.raw`Combine over the common denominator: $\dfrac{(2x - 1) - (x + 2)}{x + 2} \ge 0 \implies \dfrac{x - 3}{x + 2} \ge 0$.`,
          String.raw`Critical points: $x = -2$ (denominator, excluded) and $x = 3$ (numerator, included).`,
          String.raw`Leading ratio is $(+)/(+) = +$, giving $(-\infty, -2): +$, $(-2, 3): -$, $(3, \infty): +$.`,
          String.raw`Take the nonnegative intervals including $x = 3$.`,
        ],
        finalAnswer: String.raw`The solution set is $(-\infty, -2) \cup [3, \infty)$.`,
      },
      {
        id: 'ch0-t4-ex-03',
        title: 'Factoring a Cubic via the Gauss Rational Root Theorem',
        problem: String.raw`Find all real roots of $x^3 - 4x^2 + x + 6 = 0$.`,
        steps: [
          String.raw`Since the polynomial is monic ($a_3 = 1$), the Gauss theorem says any rational root divides $a_0 = 6$: candidates are $\{\pm 1, \pm 2, \pm 3, \pm 6\}$.`,
          String.raw`Test small candidates: $P(1) = 1 - 4 + 1 + 6 = 4 \neq 0$, while $P(-1) = -1 - 4 - 1 + 6 = 0$. Thus $x = -1$ is a root and $(x + 1)$ is a factor.`,
          String.raw`Divide by $(x + 1)$: $x^3 - 4x^2 + x + 6 = (x + 1)(x^2 - 5x + 6)$.`,
          String.raw`Factor the quadratic: $x^2 - 5x + 6 = (x - 2)(x - 3)$.`,
          String.raw`Read off all roots: $(x + 1)(x - 2)(x - 3) = 0 \implies x \in \{-1, 2, 3\}$.`,
        ],
        finalAnswer: String.raw`The real roots are $-1, 2$, and $3$.`,
      },
      {
        id: 'ch0-t4-ex-04',
        title: 'Parameter Conditions Using Discriminant and Vieta',
        problem: String.raw`For what values of $m$ does $x^2 - (m + 1)x + (m + 4) = 0$ have two distinct positive real roots?`,
        steps: [
          String.raw`Two **distinct real roots** require $\Delta > 0$: $\Delta = (m + 1)^2 - 4(m + 4) = m^2 + 2m + 1 - 4m - 16 = m^2 - 2m - 15 > 0$.`,
          String.raw`Factor: $(m - 5)(m + 3) > 0 \implies m \in (-\infty, -3) \cup (5, \infty)$.`,
          String.raw`For **both roots positive**, Vieta formulas require positive sum and product: $x_1 + x_2 = m + 1 > 0 \implies m > -1$ and $x_1 x_2 = m + 4 > 0 \implies m > -4$.`,
          String.raw`Intersect all three conditions: $((-\infty, -3) \cup (5, \infty)) \cap (-1, \infty) \cap (-4, \infty) = (5, \infty)$.`,
        ],
        finalAnswer: String.raw`$m \in (5, \infty)$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch0-t4-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Solve $x^2 - 5x + 6 < 0$ using a sign chart.`,
        hint: String.raw`Factor the left side as $(x - 2)(x - 3)$ and check the sign between the roots.`,
        answer: String.raw`The solution set is the open interval $(2, 3)$.`,
        steps: [
          String.raw`Factor: $(x - 2)(x - 3) < 0$. The roots are $x = 2$ and $x = 3$.`,
          String.raw`The leading coefficient is $+1 > 0$, so signs run $(3, \infty): +$, $(2, 3): -$, $(-\infty, 2): +$.`,
          String.raw`Since the inequality is strict, exclude endpoints to get $(2, 3)$.`,
        ],
      },
      {
        id: 'ch0-t4-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Find the solution set of $\dfrac{x^2 + 1}{x^2 - 9} \le 0$.`,
        hint: String.raw`Does the numerator $x^2 + 1$ ever vanish or become negative?`,
        answer: String.raw`The solution set is the open interval $(-3, 3)$.`,
        steps: [
          String.raw`Since $x^2 \ge 0$ for all $x \in \mathbb{R}$, we have $x^2 + 1 \ge 1 > 0$; the numerator is strictly positive and has no real roots.`,
          String.raw`Thus the sign depends only on the denominator $x^2 - 9 = (x - 3)(x + 3)$, and the fraction can never equal $0$.`,
          String.raw`Excluding the poles $-3$ and $3$, the sign chart gives $(-3, 3)$.`,
        ],
      },
      {
        id: 'ch0-t4-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Find all rational roots of $2x^3 - 3x^2 - 8x - 3 = 0$ using the Gauss Rational Root Theorem.`,
        hint: String.raw`Candidates $p/q$ satisfy $p \mid (-3)$ and $q \mid 2$, so test from $\{\pm 1, \pm 3, \pm \frac{1}{2}, \pm \frac{3}{2}\}$.`,
        answer: String.raw`The roots are $-\frac{1}{2}, -1$, and $3$.`,
        steps: [
          String.raw`Divisors of $a_0 = -3$ are $\{\pm 1, \pm 3\}$ and positive divisors of $a_3 = 2$ are $\{1, 2\}$, giving candidates $\pm 1, \pm 3, \pm \frac{1}{2}, \pm \frac{3}{2}$.`,
          String.raw`Evaluate: $P(-1) = -2 - 3 + 8 - 3 = 0$, so $x = -1$ is a root.`,
          String.raw`Divide by $(x + 1)$: $2x^3 - 3x^2 - 8x - 3 = (x + 1)(2x^2 - 5x - 3)$.`,
          String.raw`Factor the quadratic: $2x^2 - 5x - 3 = (2x + 1)(x - 3) = 0 \implies x = -\frac{1}{2}$ or $x = 3$.`,
        ],
      },
      {
        id: 'ch0-t4-try-04',
        difficulty: 'İleri',
        prompt: String.raw`Find the full solution set and the smallest positive integer satisfying $\dfrac{x^2 - 4x + 4}{x^2 - 5x + 6} \ge 0$.`,
        hint: String.raw`The numerator factors as $(x - 2)^2$, but always check whether $x = 2$ also zeros out the denominator!`,
        answer: String.raw`Solution set: $(-\infty, 2) \cup (3, \infty)$; smallest positive integer: $1$.`,
        steps: [
          String.raw`Factor top and bottom: $\dfrac{(x - 2)^2}{(x - 2)(x - 3)} \ge 0$.`,
          String.raw`**Domain restriction:** Both $x = 2$ and $x = 3$ make the denominator zero, so neither can lie in the solution set.`,
          String.raw`For $x \neq 2$, cancel one $(x - 2)$ factor to obtain $\dfrac{x - 2}{x - 3} \ge 0$ ($x \neq 2$).`,
          String.raw`Sign chart: $(-\infty, 2): +$, $(2, 3): -$, $(3, \infty): +$. Excluding $x = 2$ gives $(-\infty, 2) \cup (3, \infty)$, whose smallest positive integer is $1$.`,
        ],
      },
    ],
  },
  {
    id: 'ch0-t5',
    chapterId: 'ch0',
    number: '0.5',
    title: 'Analytic Geometry of the Line',
    shortSummary: 'Distance formula, slope, line equations, parallel/perpendicular conditions, and point-to-line distance.',
    pdfPages: 'Book pp. 19–28',
    blocks: [
      {
        type: 'heading',
        text: 'Why Study Lines Before Derivatives?',
      },
      {
        type: 'paragraph',
        text: String.raw`The central idea of differential calculus is that if you zoom in far enough on a smooth curve, it looks like a tiny **straight line segment**. We call that line the tangent line, and its slope the derivative. Distance, slope, and line equations are therefore the exact alphabet of every tangent and normal problem ahead.`,
      },
      {
        type: 'heading',
        text: 'Distance Between Two Points and Midpoint',
      },
      {
        type: 'paragraph',
        text: String.raw`Given $A(x_1, y_1)$ and $B(x_2, y_2)$, drawing horizontal and vertical legs creates a right triangle with leg lengths $|x_2 - x_1|$ and $|y_2 - y_1|$. The Pythagorean theorem immediately delivers the distance formula. The **midpoint** is simply the average of the coordinates.`,
      },
      {
        type: 'formula',
        latex: String.raw`|AB| = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}, \qquad M = \left(\frac{x_1 + x_2}{2},\; \frac{y_1 + y_2}{2}\right)`,
        caption: 'Distance and midpoint formulas derived from Pythagoras.',
      },
      {
        type: 'heading',
        text: 'Slope and Equations of a Line',
      },
      {
        type: 'paragraph',
        text: String.raw`The angle $\alpha \in [0, \pi)$ formed with the positive $x$-axis is the line's **inclination angle**, and $m = \tan\alpha$ is its **slope**. Given two points, slope equals vertical change divided by horizontal change. Horizontal lines have $\Delta y = 0$ so $m = 0$; vertical lines ($x = c$) have $\Delta x = 0$ so their slope is **undefined**.`,
      },
      {
        type: 'diagram',
        diagramId: 'line-slope-distance',
        caption: String.raw`Geometric view of $\Delta x = x_2 - x_1$, $\Delta y = y_2 - y_1$, slope $m = \tan\alpha$, and distance $|AB|$.`,
      },
      {
        type: 'table',
        headers: ['Form', 'Equation', 'When It Is Most Useful'],
        rows: [
          ['Point–slope', String.raw`$y - y_1 = m(x - x_1)$`, String.raw`Primary form for tangent lines`],
          ['Slope–intercept', String.raw`$y = mx + n$`, String.raw`Reading slope and $y$-intercept directly`],
          ['Two-point', String.raw`$\frac{y - y_1}{y_2 - y_1} = \frac{x - x_1}{x_2 - x_1}$`, String.raw`Given $A(x_1, y_1)$ and $B(x_2, y_2)$ ($x_1 \neq x_2$)`],
          ['Intercept form', String.raw`$\frac{x}{p} + \frac{y}{q} = 1$`, String.raw`Line passes through $(p, 0)$ and $(0, q)$`],
          ['General (implicit)', String.raw`$ax + by + c = 0$`, String.raw`Distance formulas and vertical lines`],
        ],
        caption: 'Equivalent algebraic forms of a straight line.',
      },
      {
        type: 'heading',
        text: 'Parallel and Perpendicular Conditions',
      },
      {
        type: 'paragraph',
        text: String.raw`Two non-vertical lines are **parallel** exactly when they share the same inclination angle, hence $m_1 = m_2$. Why does **perpendicularity** give $m_1 \cdot m_2 = -1$? If the first line has angle $\alpha$, a perpendicular line has angle $\alpha + 90^\circ$. By rotating a right triangle (or trig identity), $\tan(\alpha + 90^\circ) = -\cot\alpha = -\frac{1}{\tan\alpha}$, so multiplying yields $m_1 \cdot m_2 = -1$.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Relative Positions of Two Lines',
        body: [
          String.raw`For $d_1 : a_1 x + b_1 y + c_1 = 0$ and $d_2 : a_2 x + b_2 y + c_2 = 0$:`,
          String.raw`1. **Parallel:** $\frac{a_1}{a_2} = \frac{b_1}{b_2} \neq \frac{c_1}{c_2}$ (equal slopes: $m_1 = m_2$).`,
          String.raw`2. **Coincident:** $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$ (the same line).`,
          String.raw`3. **Intersecting:** $\frac{a_1}{a_2} \neq \frac{b_1}{b_2}$. Specifically, **perpendicular** intersection satisfies $a_1 a_2 + b_1 b_2 = 0$ (equivalently $m_1 \cdot m_2 = -1$ when non-vertical).`,
        ],
      },
      {
        type: 'heading',
        text: 'Distance from a Point to a Line',
      },
      {
        type: 'paragraph',
        text: String.raw`The distance from $A(x_0, y_0)$ to a line $d : ax + by + c = 0$ means the **shortest** segment length: the perpendicular $[AH]$ dropped from $A$ to $d$. Because $AH$ has slope $b/a$ (perpendicular to $-a/b$), its equation is $y - y_0 = \frac{b}{a}(x - x_0)$. Intersecting $AH$ with $d$ to locate the foot $H$ and evaluating $|AH|$ (Balcı, p. 25) produces the classic formula:`,
      },
      {
        type: 'formula',
        latex: String.raw`\ell = \frac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}`,
        caption: String.raw`Perpendicular distance from $A(x_0, y_0)$ to $ax + by + c = 0$.`,
      },
      {
        type: 'paragraph',
        text: String.raw`The same formula yields the distance between two parallel lines: picking any $(x_0, y_0)$ on $ax + by + c_1 = 0$ gives $ax_0 + by_0 = -c_1$, so its distance to $ax + by + c_2 = 0$ is $\ell = \dfrac{|-c_1 + c_2|}{\sqrt{a^2 + b^2}} = \dfrac{|c_1 - c_2|}{\sqrt{a^2 + b^2}}$.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Match Coefficients Before Using the Parallel-Line Distance Formula',
        body: [
          String.raw`For $3x - 4y + 10 = 0$ and $6x - 8y - 5 = 0$, do not plug in $c_1 = 10$ and $c_2 = -5$ directly! First scale so the $x$ and $y$ coefficients match ($6x - 8y + 20 = 0$ and $6x - 8y - 5 = 0$), then compute $\ell = \frac{|20 - (-5)|}{\sqrt{6^2 + (-8)^2}} = \frac{25}{10} = 2.5$.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch0-t5-ex-01',
        title: 'Equation of a Perpendicular Line',
        problem: String.raw`Find the equation of the line passing through $A(2, -1)$ that is perpendicular to $y = 2x - 3$.`,
        steps: [
          String.raw`Read the slope of the given line from $y = mx + n$: $m_1 = 2$.`,
          String.raw`Apply the perpendicular condition ($m_1 \cdot m_2 = -1$): $2 \cdot m_2 = -1 \implies m_2 = -\frac{1}{2}$.`,
          String.raw`Use point–slope form ($y - y_1 = m(x - x_1)$): $y - (-1) = -\frac{1}{2}(x - 2)$.`,
          String.raw`Simplify: $y + 1 = -\frac{1}{2}x + 1 \implies y = -\frac{1}{2}x$ (or $x + 2y = 0$).`,
        ],
        finalAnswer: String.raw`$y = -\frac{1}{2}x$ (in general form $x + 2y = 0$).`,
      },
      {
        id: 'ch0-t5-ex-02',
        title: 'Area of a Triangle via Point-to-Line Distance',
        problem: String.raw`Calculate the area of triangle $ABC$ with vertices $A(-4, 6)$, $B(1, 1)$, and $C(-7, 7)$.`,
        steps: [
          String.raw`Choose side $BC$ as the base. By the distance formula, $|BC| = \sqrt{(-7 - 1)^2 + (7 - 1)^2} = \sqrt{64 + 36} = \sqrt{100} = 10$.`,
          String.raw`Find the equation of line $BC$ via two-point form: $\frac{y - 1}{7 - 1} = \frac{x - 1}{-7 - 1} \implies \frac{y - 1}{6} = \frac{x - 1}{-8} \implies -8y + 8 = 6x - 6 \implies 3x + 4y - 7 = 0$.`,
          String.raw`The altitude $h$ from $A(-4, 6)$ to line $BC$ is the point-to-line distance: $h = \dfrac{|3(-4) + 4(6) - 7|}{\sqrt{3^2 + 4^2}} = \dfrac{|-12 + 24 - 7|}{5} = \dfrac{5}{5} = 1$.`,
          String.raw`Compute the area: $\text{Area}(\triangle ABC) = \frac{1}{2} \cdot |BC| \cdot h = \frac{1}{2} \cdot 10 \cdot 1 = 5$.`,
        ],
        finalAnswer: String.raw`$5$ square units.`,
      },
      {
        id: 'ch0-t5-ex-03',
        title: 'Distance Between Two Parallel Lines',
        problem: String.raw`Find the distance between the parallel lines $4x - 3y + 15 = 0$ and $8x - 6y + 25 = 0$.`,
        steps: [
          String.raw`Multiply the first equation by $2$ to match the $x$ and $y$ coefficients: $8x - 6y + 30 = 0$.`,
          String.raw`Comparing with $8x - 6y + 25 = 0$, we have $a = 8, b = -6, c_1 = 30, c_2 = 25$.`,
          String.raw`Apply the parallel-line distance formula: $\ell = \dfrac{|c_1 - c_2|}{\sqrt{a^2 + b^2}} = \dfrac{|30 - 25|}{\sqrt{8^2 + (-6)^2}} = \dfrac{5}{\sqrt{64 + 36}} = \dfrac{5}{10} = \frac{1}{2}$.`,
        ],
        finalAnswer: String.raw`$\frac{1}{2}$ units ($0.5$).`,
      },
    ],
    tryIt: [
      {
        id: 'ch0-t5-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Find the equation of the line through $A(1, 3)$ and $B(2, 5)$ and locate its $x$-intercept.`,
        hint: String.raw`First compute the slope, then substitute $y = 0$ for the $x$-intercept.`,
        answer: String.raw`Line: $y = 2x + 1$; $x$-intercept: $\left(-\frac{1}{2}, 0\right)$.`,
        steps: [
          String.raw`Slope: $m = \frac{5 - 3}{2 - 1} = 2$.`,
          String.raw`Point–slope form: $y - 3 = 2(x - 1) \implies y = 2x + 1$.`,
          String.raw`Set $y = 0$: $0 = 2x + 1 \implies x = -\frac{1}{2}$, giving $\left(-\frac{1}{2}, 0\right)$.`,
        ],
      },
      {
        id: 'ch0-t5-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Find the distance from $A(2, -1)$ to the line $4x + 3y + 10 = 0$.`,
        hint: String.raw`Substitute $(x_0, y_0) = (2, -1)$ into $\ell = \frac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}$.`,
        answer: String.raw`$3$ units.`,
        steps: [
          String.raw`Numerator: $|4(2) + 3(-1) + 10| = |8 - 3 + 10| = 15$.`,
          String.raw`Denominator: $\sqrt{4^2 + 3^2} = \sqrt{16 + 9} = 5$.`,
          String.raw`Quotient: $\ell = \frac{15}{5} = 3$ units.`,
        ],
      },
      {
        id: 'ch0-t5-try-03',
        difficulty: 'İleri',
        prompt: String.raw`Find the point on the line $y = -x + 2$ closest to $A(3, 5)$.`,
        hint: String.raw`The closest point is the foot of the perpendicular dropped from $A$ to the line.`,
        answer: String.raw`$H(0, 2)$.`,
        steps: [
          String.raw`Since the given line has slope $m_1 = -1$, the perpendicular line has slope $m_2 = 1$.`,
          String.raw`Equation of the perpendicular through $A(3, 5)$: $y - 5 = 1(x - 3) \implies y = x + 2$.`,
          String.raw`Solve the system: $x + 2 = -x + 2 \implies 2x = 0 \implies x = 0$, and then $y = 2$.`,
        ],
      },
    ],
  },
  {
    id: 'ch0-t6',
    chapterId: 'ch0',
    number: '0.6',
    title: 'Analytic Geometry of the Circle',
    shortSummary: 'Standard and general circle equations, completing the square, and line-circle relations.',
    pdfPages: 'Book pp. 29–31',
    blocks: [
      {
        type: 'heading',
        text: 'From the Distance Formula to the Circle',
      },
      {
        type: 'paragraph',
        text: String.raw`A **circle** is the set of all points $P(x, y)$ in the plane lying at a fixed positive distance $r$ from a fixed center $M(a, b)$. Translating this sentence with the distance formula from the previous section gives $|PM| = r$ immediately.`,
      },
      {
        type: 'formula',
        latex: String.raw`\sqrt{(x - a)^2 + (y - b)^2} = r \iff (x - a)^2 + (y - b)^2 = r^2`,
        caption: String.raw`Standard equation of the circle with center $M(a, b)$ and radius $r$.`,
      },
      {
        type: 'paragraph',
        text: String.raw`When the center sits at the origin ($a = b = 0$) we obtain $x^2 + y^2 = r^2$. Setting $r = 1$ yields the **unit circle** $x^2 + y^2 = 1$, which will serve as the home of trigonometric functions in the next chapter.`,
      },
      {
        type: 'heading',
        text: 'General Form and Completing the Square',
      },
      {
        type: 'paragraph',
        text: String.raw`Expanding the standard equation gives $x^2 + y^2 - 2ax - 2by + (a^2 + b^2 - r^2) = 0$. Letting $D = -2a$, $E = -2b$, and $F = a^2 + b^2 - r^2$ produces the **general equation of a circle**: $x^2 + y^2 + Dx + Ey + F = 0$.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Conversely, when handed the general equation, we never have to memorize the center and radius formulas—**completing the square** in $x$ and $y$ reveals them automatically:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned} \left(x + \frac{D}{2}\right)^2 + \left(y + \frac{E}{2}\right)^2 &= \frac{D^2}{4} + \frac{E^2}{4} - F = \frac{D^2 + E^2 - 4F}{4} \\ M(a, b) = \left(-\frac{D}{2},\; -\frac{E}{2}\right), &\qquad r = \frac{1}{2}\sqrt{D^2 + E^2 - 4F} \end{aligned}`,
        caption: 'Deriving the center and radius from the general equation by completing the square.',
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Not Every $x^2 + y^2 + Dx + Ey + F = 0$ Is a Circle',
        body: [
          String.raw`Always inspect the sign of $D^2 + E^2 - 4F$:`,
          String.raw`• If $D^2 + E^2 - 4F > 0$, it defines a real **circle**.`,
          String.raw`• If $D^2 + E^2 - 4F = 0$, the radius is $0$ and it represents the single **point** $M(-D/2, -E/2)$.`,
          String.raw`• If $D^2 + E^2 - 4F < 0$, a sum of squares cannot be negative, so the solution set in $\mathbb{R}^2$ is **empty** ($\varnothing$).`,
          String.raw`Also, if $x^2$ and $y^2$ share a common nonzero coefficient other than $1$, divide through first; any nonzero $xy$ term rules out a circle.`,
        ],
      },
      {
        type: 'heading',
        text: 'Relative Position of a Line and a Circle',
      },
      {
        type: 'paragraph',
        text: String.raw`To decide whether a line meets a circle, we rarely need to solve a quadratic system. Simply compute the perpendicular distance $\ell = \frac{|Aa + Bb + C|}{\sqrt{A^2 + B^2}}$ from the circle's center $M(a, b)$ to the line and compare $\ell$ against the radius $r$.`,
      },
      {
        type: 'diagram',
        diagramId: 'circle-tangent',
        caption: String.raw`Comparing center-to-line distance $\ell$ with radius $r$: at tangency ($\ell = r$), the radius is perpendicular to the tangent line.`,
      },
      {
        type: 'table',
        headers: ['Distance Condition', 'Intersection Points', 'Geometric Meaning'],
        rows: [
          [String.raw`$\ell < r$`, '2 distinct points', 'Secant line (cuts a chord)'],
          [String.raw`$\ell = r$`, '1 point', 'Tangent line (perpendicular to radius)'],
          [String.raw`$\ell > r$`, '0 points', 'Line misses the circle'],
        ],
        caption: 'Line–circle relative position criterion.',
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Tangent and Chord Shortcuts',
        body: [
          String.raw`When a line lies outside a circle, the **closest point** on the circle sits along the perpendicular from the center to the line, at distance $\ell - r$ (the farthest point lies at $\ell + r$).`,
          String.raw`If a line cuts off a chord of length $k$, the perpendicular from the center bisects the chord, giving the right-triangle relation $r^2 = \ell^2 + (k/2)^2$.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch0-t6-ex-01',
        title: 'Completing the Square and Closest Point to a Line',
        problem: String.raw`Find the distance from the closest point on the circle $x^2 + y^2 + 2x - 4y - 11 = 0$ to the line $3x - 4y - 19 = 0$.`,
        steps: [
          String.raw`Complete the square: $(x^2 + 2x) + (y^2 - 4y) = 11 \implies (x + 1)^2 - 1 + (y - 2)^2 - 4 = 11 \implies (x + 1)^2 + (y - 2)^2 = 16$.`,
          String.raw`Read off center $M(-1, 2)$ and radius $r = \sqrt{16} = 4$.`,
          String.raw`Compute the center-to-line distance: $\ell = \dfrac{|3(-1) - 4(2) - 19|}{\sqrt{3^2 + (-4)^2}} = \dfrac{|-3 - 8 - 19|}{5} = \dfrac{30}{5} = 6$.`,
          String.raw`Since $\ell = 6 > r = 4$, the line lies outside the circle, so the minimum distance is $\ell - r = 6 - 4 = 2$.`,
        ],
        finalAnswer: String.raw`$2$ units.`,
      },
      {
        id: 'ch0-t6-ex-02',
        title: 'Finding a Parameter for Tangency',
        problem: String.raw`For what value of $m$ is the line $y = 4$ tangent to the circle $x^2 + y^2 - 6x + 1 - m = 0$?`,
        steps: [
          String.raw`From the general form, $D = -6, E = 0, F = 1 - m$. The center is $M\!\left(-\frac{-6}{2}, -\frac{0}{2}\right) = M(3, 0)$.`,
          String.raw`The distance from $M(3, 0)$ to the horizontal line $y - 4 = 0$ is $\ell = |0 - 4| = 4$.`,
          String.raw`Tangency requires $r = \ell = 4$.`,
          String.raw`Set up the radius formula: $\frac{1}{2}\sqrt{(-6)^2 + 0^2 - 4(1 - m)} = 4 \implies \sqrt{32 + 4m} = 8$.`,
          String.raw`Square both sides: $32 + 4m = 64 \implies 4m = 32 \implies m = 8$.`,
        ],
        finalAnswer: String.raw`$m = 8$.`,
      },
      {
        id: 'ch0-t6-ex-03',
        title: 'Tangent Line at a Point on the Circle',
        problem: String.raw`Find the tangent line to the circle with center $M(-1, 5)$ at the point $P(3, 1)$ on the circle.`,
        steps: [
          String.raw`At the point of tangency, the radius $MP$ is perpendicular to the tangent line. Compute the slope of $MP$: $m_{MP} = \frac{1 - 5}{3 - (-1)} = \frac{-4}{4} = -1$.`,
          String.raw`By perpendicularity ($m_{MP} \cdot m_t = -1$), the tangent slope is $m_t = 1$.`,
          String.raw`Write the line through $P(3, 1)$ with slope $1$: $y - 1 = 1(x - 3) \implies y = x - 2$.`,
        ],
        finalAnswer: String.raw`$y = x - 2$ (or $x - y - 2 = 0$).`,
      },
    ],
    tryIt: [
      {
        id: 'ch0-t6-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Write the standard equation of the circle with center $M(2, -1)$ passing through $P(5, 3)$.`,
        hint: String.raw`Compute the radius using $r = |MP|$.`,
        answer: String.raw`$(x - 2)^2 + (y + 1)^2 = 25$.`,
        steps: [
          String.raw`Distance formula: $r^2 = (5 - 2)^2 + (3 - (-1))^2 = 3^2 + 4^2 = 9 + 16 = 25$.`,
          String.raw`Substitute into $(x - a)^2 + (y - b)^2 = r^2$: $(x - 2)^2 + (y + 1)^2 = 25$.`,
        ],
      },
      {
        id: 'ch0-t6-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Find the center and radius of $x^2 + y^2 - 4x + 10y + 20 = 0$.`,
        hint: String.raw`Complete the square for both $(x^2 - 4x)$ and $(y^2 + 10y)$.`,
        answer: String.raw`Center $M(2, -5)$ and radius $r = 3$.`,
        steps: [
          String.raw`Group and complete the squares: $(x^2 - 4x + 4) + (y^2 + 10y + 25) = -20 + 4 + 25$.`,
          String.raw`Simplify: $(x - 2)^2 + (y + 5)^2 = 9$.`,
          String.raw`Read off center $M(2, -5)$ and radius $r = \sqrt{9} = 3$.`,
        ],
      },
      {
        id: 'ch0-t6-try-03',
        difficulty: 'İleri',
        prompt: String.raw`Find the equation of the circle centered at the origin that is tangent to the line $3x - 4y + 10 = 0$.`,
        hint: String.raw`The radius equals the distance from $(0, 0)$ to the tangent line.`,
        answer: String.raw`$x^2 + y^2 = 4$.`,
        steps: [
          String.raw`With center $M(0, 0)$, tangency requires $r = \ell = \dfrac{|3(0) - 4(0) + 10|}{\sqrt{3^2 + (-4)^2}} = \dfrac{10}{5} = 2$.`,
          String.raw`Substitute into $x^2 + y^2 = r^2$: $x^2 + y^2 = 4$.`,
        ],
      },
    ],
  },
];
