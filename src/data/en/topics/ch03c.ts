import type { TopicContent } from '../../../types/curriculum';

export const CH03C_TOPICS_EN: TopicContent[] = [
  {
    id: 'ch3-t11',
    chapterId: 'ch3',
    number: '3.11',
    title: 'Parametric Differentiation',
    shortSummary: 'Finding dy/dx and slopes at given parameters for x = x(t), y = y(t) curves.',
    pdfPages: 'Book pp. 141–142',
    blocks: [
      { type: 'heading', text: 'The Parametric Curve Idea: Tracking Motion in Time' },
      {
        type: 'paragraph',
        text: String.raw`So far, we have described curves mainly in the explicit form $y = f(x)$, tying $y$ directly to $x$. Now imagine a particle moving across the plane: a circle, a cycloid, or a self-intersecting loop often cannot be written as a single function $y = f(x)$. Instead, both coordinates are given as functions of a third variable $t$ (the parameter, often representing time).`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{cases}
x = u(t) \\
y = v(t)
\end{cases}
\qquad (t \in I \subseteq \mathbb{R})`,
        caption: String.raw`Parametric representation of a plane curve. As $t$ varies, the point $(x(t), y(t))$ traces out the path.`,
      },
      {
        type: 'paragraph',
        text: String.raw`We can compute the tangent slope $\frac{dy}{dx}$ directly without eliminating $t$ first. In fact, eliminating the parameter is frequently impossible algebraically or far longer than differentiating parametrically.`,
      },
      { type: 'heading', text: 'Deriving the Formula via Limits and the Chain Rule' },
      {
        type: 'paragraph',
        text: String.raw`Suppose $u(t)$ and $v(t)$ are differentiable with respect to $t$. When the parameter changes by $\Delta t$, the horizontal change is $\Delta x = u(t + \Delta t) - u(t)$ and the vertical change is $\Delta y = v(t + \Delta t) - v(t)$. Dividing both increments by $\Delta t$ gives:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\frac{\Delta y}{\Delta x} &= \frac{v(t + \Delta t) - v(t)}{u(t + \Delta t) - u(t)} = \frac{\dfrac{v(t + \Delta t) - v(t)}{\Delta t}}{\dfrac{u(t + \Delta t) - u(t)}{\Delta t}} \\[8pt]
\text{Taking the limit } (\Delta t \to 0 \implies \Delta x \to 0): \quad
\frac{dy}{dx} &= \lim_{\Delta t \to 0} \frac{\Delta y}{\Delta x} = \frac{\dfrac{dv}{dt}}{\dfrac{du}{dt}} = \frac{dy/dt}{dx/dt}
\end{aligned}`,
        caption: String.raw`Provided $\frac{dx}{dt} \neq 0$, the slope $\frac{dy}{dx}$ is the ratio of vertical velocity to horizontal velocity.`,
      },
      {
        type: 'paragraph',
        text: String.raw`The Chain Rule gives the exact same formula in one line: if the curve locally defines $y = f(x)$, then $v(t) = f(u(t))$. Differentiating both sides with respect to $t$ yields $v'(t) = f'(u(t)) \cdot u'(t)$, so whenever $u'(t) \neq 0$ we get $f'(x) = \frac{v'(t)}{u'(t)}$.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'First Parametric Derivative (Newton Dot Notation)',
        body: [
          String.raw`Writing $\dot{x} = \frac{dx}{dt}$ and $\dot{y} = \frac{dy}{dt}$ (Newton's dot notation for parameter derivatives) keeps calculations compact. Always verify that the denominator $\dot{x}$ is nonzero.`,
        ],
        latex: String.raw`\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{\dot{y}}{\dot{x}} \qquad (\dot{x} \neq 0)`,
      },
      { type: 'heading', text: 'Geometric Meaning of Horizontal and Vertical Tangents' },
      {
        type: 'list',
        items: [
          String.raw`Horizontal tangent: When $\dot{y} = 0$ and $\dot{x} \neq 0$, we have $\frac{dy}{dx} = 0$; the particle is momentarily moving purely horizontally.`,
          String.raw`Vertical tangent: When $\dot{x} = 0$ and $\dot{y} \neq 0$, the denominator vanishes and the tangent line is perpendicular to the $x$-axis (undefined slope).`,
          String.raw`Singular (stationary) point: When both $\dot{x} = 0$ and $\dot{y} = 0$, the ratio produces $\frac{0}{0}$; cusps or corners can appear, so $\lim_{t \to t_0} \frac{\dot{y}(t)}{\dot{x}(t)}$ must be inspected separately.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Common Mistake: Plugging an $x$-Value in Place of $t$',
        body: [
          String.raw`When a question asks for the slope at a given $x = x_0$, first solve $x(t) = x_0$ to find the matching parameter $t_0$, and then substitute $t_0$ into $\frac{\dot{y}}{\dot{x}}$. Substituting $x_0$ directly for $t$ produces the wrong slope.`,
        ],
      },
      { type: 'heading', text: 'Summary Workflow' },
      {
        type: 'table',
        headers: ['Step', 'Action', 'Watch Out For'],
        rows: [
          ['1', String.raw`Compute $\dot{x} = \frac{dx}{dt}$ and $\dot{y} = \frac{dy}{dt}$.`, String.raw`Both derivatives are with respect to $t$.`],
          ['2', String.raw`Form and simplify $\frac{dy}{dx} = \frac{\dot{y}}{\dot{x}}$.`, String.raw`State the condition $\dot{x} \neq 0$.`],
          ['3', String.raw`Evaluate at the given parameter $t_0$.`, String.raw`The point is $(x(t_0), y(t_0))$.`],
        ],
        caption: String.raw`Three-step routine for finding first parametric derivatives.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Looking Ahead to Second Derivatives',
        body: [
          String.raw`This section covers only the first derivative $\frac{dy}{dx}$. The second parametric derivative $\frac{d^2y}{dx^2}$ is definitely NOT $\frac{\ddot{y}}{\ddot{x}}$; the exact formula is derived and illustrated in Section 3.13 (Higher-Order Derivatives).`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t11-ex-01',
        title: 'Tangent Slope on a Cycloid',
        problem: String.raw`Find $\frac{dy}{dx}$ for the cycloid $\begin{cases} x = 2(t - \sin t) \\ y = 2(1 - \cos t) \end{cases}$ and evaluate its slope at $t = \frac{\pi}{2}$.`,
        steps: [
          String.raw`Differentiate each coordinate with respect to $t$ using trigonometric rules: $\dot{x} = \frac{dx}{dt} = 2(1 - \cos t)$ and $\dot{y} = \frac{dy}{dt} = 2\sin t$.`,
          String.raw`Apply the parametric derivative formula and cancel the factor of $2$: $\frac{dy}{dx} = \frac{\dot{y}}{\dot{x}} = \frac{2\sin t}{2(1 - \cos t)} = \frac{\sin t}{1 - \cos t}$ ($1 - \cos t \neq 0$, i.e., $t \neq 2k\pi$).`,
          String.raw`Using half-angle identities, we can also write this compactly as $\frac{\sin t}{1 - \cos t} = \frac{2\sin(t/2)\cos(t/2)}{2\sin^2(t/2)} = \cot\!\left(\frac{t}{2}\right)$.`,
          String.raw`Substitute $t = \frac{\pi}{2}$: $y'\!\left(\frac{\pi}{2}\right) = \frac{\sin(\pi/2)}{1 - \cos(\pi/2)} = \frac{1}{1 - 0} = 1$.`,
        ],
        finalAnswer: String.raw`$\dfrac{dy}{dx} = \dfrac{\sin t}{1 - \cos t} = \cot\!\left(\dfrac{t}{2}\right), \quad y'\!\left(\dfrac{\pi}{2}\right) = 1$`,
      },
      {
        id: 'ch3-t11-ex-02',
        title: 'Exponential Parameterization and Tangent Line',
        problem: String.raw`Find $\frac{dy}{dx}$ for $\begin{cases} x = e^{2t} \\ y = t e^{-t} \end{cases}$ and write the equation of the tangent line at $t = 0$.`,
        steps: [
          String.raw`Differentiate with respect to $t$ using the Chain and Product Rules: $\dot{x} = 2e^{2t}$ and $\dot{y} = 1\cdot e^{-t} + t(-e^{-t}) = e^{-t}(1 - t)$.`,
          String.raw`Since $\dot{x} = 2e^{2t} > 0$ for every $t \in \mathbb{R}$, apply the parametric rule directly: $\frac{dy}{dx} = \frac{e^{-t}(1 - t)}{2e^{2t}} = \frac{1 - t}{2e^{3t}}$.`,
          String.raw`At $t = 0$, the point on the curve is $(x(0), y(0)) = (e^0, 0\cdot e^0) = (1, 0)$ and the slope is $m = \frac{1 - 0}{2e^0} = \frac{1}{2}$.`,
          String.raw`Use point-slope form $y - y_0 = m(x - x_0)$: $y - 0 = \frac{1}{2}(x - 1)$, so $y = \frac{1}{2}x - \frac{1}{2}$.`,
        ],
        finalAnswer: String.raw`$\dfrac{dy}{dx} = \dfrac{1 - t}{2e^{3t}}, \quad \text{tangent line: } y = \dfrac{1}{2}x - \dfrac{1}{2}$`,
      },
      {
        id: 'ch3-t11-ex-03',
        title: 'Rational Parameterization (Folium of Descartes)',
        problem: String.raw`Compute $\frac{dy}{dx}$ at $t = 1$ for the parameterized curve $\begin{cases} x = \dfrac{3t}{1 + t^3} \\ y = \dfrac{3t^2}{1 + t^3} \end{cases}$ ($t \neq -1$).`,
        steps: [
          String.raw`Apply the Quotient Rule to $x(t)$: $\dot{x} = \frac{3(1 + t^3) - 3t(3t^2)}{(1 + t^3)^2} = \frac{3 + 3t^3 - 9t^3}{(1 + t^3)^2} = \frac{3 - 6t^3}{(1 + t^3)^2}$.`,
          String.raw`Apply the Quotient Rule to $y(t)$: $\dot{y} = \frac{6t(1 + t^3) - 3t^2(3t^2)}{(1 + t^3)^2} = \frac{6t + 6t^4 - 9t^4}{(1 + t^3)^2} = \frac{6t - 3t^4}{(1 + t^3)^2}$.`,
          String.raw`Cancel the common denominator $(1 + t^3)^2$ and simplify by $3$: $\frac{dy}{dx} = \frac{6t - 3t^4}{3 - 6t^3} = \frac{t(2 - t^3)}{1 - 2t^3}$.`,
          String.raw`Substitute $t = 1$: $y'(1) = \frac{1(2 - 1)}{1 - 2} = \frac{1}{-1} = -1$. (Geometrically, $(x(1), y(1)) = \left(\frac{3}{2}, \frac{3}{2}\right)$ is the symmetric tip of the loop.)`,
        ],
        finalAnswer: String.raw`$\dfrac{dy}{dx} = \dfrac{t(2 - t^3)}{1 - 2t^3}, \quad y'(1) = -1$`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t11-try-01',
        difficulty: 'Temel',
        prompt: String.raw`For the ellipse $\begin{cases} x = 5\cos t \\ y = 2\sin t \end{cases}$, find $\frac{dy}{dx}$ and evaluate it at $t = \frac{\pi}{6}$.`,
        hint: String.raw`Differentiate $x$ and $y$ with respect to $t$ first, then rewrite $\frac{\dot{y}}{\dot{x}}$ in terms of $\cot t$.`,
        answer: String.raw`$\dfrac{dy}{dx} = -\dfrac{2}{5}\cot t, \quad y'\!\left(\dfrac{\pi}{6}\right) = -\dfrac{2\sqrt{3}}{5}$`,
        steps: [
          String.raw`$\dot{x} = \frac{dx}{dt} = -5\sin t$ and $\dot{y} = \frac{dy}{dt} = 2\cos t$.`,
          String.raw`Parametric derivative: $\frac{dy}{dx} = \frac{2\cos t}{-5\sin t} = -\frac{2}{5}\cot t$ ($\sin t \neq 0$).`,
          String.raw`At $t = \frac{\pi}{6}$, $\cot\!\left(\frac{\pi}{6}\right) = \sqrt{3}$, giving $y'\!\left(\frac{\pi}{6}\right) = -\frac{2\sqrt{3}}{5}$.`,
        ],
      },
      {
        id: 'ch3-t11-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Determine all points $(x, y)$ where the curve $\begin{cases} x = t^2 - 1 \\ y = t^3 - 3t \end{cases}$ has a horizontal tangent or a vertical tangent.`,
        hint: String.raw`Solve $\dot{y} = 0, \dot{x} \neq 0$ for horizontal tangents, and $\dot{x} = 0, \dot{y} \neq 0$ for vertical tangents.`,
        answer: String.raw`Horizontal: $(0, -2)$ and $(0, 2)$; vertical: $(-1, 0)$`,
        steps: [
          String.raw`Compute $\dot{x} = 2t$ and $\dot{y} = 3t^2 - 3 = 3(t - 1)(t + 1)$.`,
          String.raw`Horizontal tangents: $\dot{y} = 0 \implies t = 1$ or $t = -1$. Both give $\dot{x} \neq 0$, yielding the points $(1^2 - 1, 1 - 3) = (0, -2)$ and $((-1)^2 - 1, -1 + 3) = (0, 2)$.`,
          String.raw`Vertical tangent: $\dot{x} = 0 \implies t = 0$. Since $\dot{y}(0) = -3 \neq 0$, the vertical tangent occurs at $(0 - 1, 0) = (-1, 0)$.`,
        ],
      },
      {
        id: 'ch3-t11-try-03',
        difficulty: 'İleri',
        prompt: String.raw`Find $\frac{dy}{dx}$ ($t \neq 0$) for $\begin{cases} x = \ln(1 + t^2) \\ y = \arctan t \end{cases}$ and evaluate the slope at $t = 1$.`,
        hint: String.raw`Both parameter derivatives share the common factor $\frac{1}{1 + t^2}$.`,
        answer: String.raw`$\dfrac{dy}{dx} = \dfrac{1}{2t}, \quad y'(1) = \dfrac{1}{2}$`,
        steps: [
          String.raw`By the logarithm and Chain Rule, $\dot{x} = \frac{2t}{1 + t^2}$; by the inverse trig rule, $\dot{y} = \frac{1}{1 + t^2}$.`,
          String.raw`Take the ratio: $\frac{dy}{dx} = \frac{1/(1 + t^2)}{2t/(1 + t^2)} = \frac{1}{2t}$ ($t \neq 0$).`,
          String.raw`At $t = 1$, $y'(1) = \frac{1}{2\cdot 1} = \frac{1}{2}$.`,
        ],
      },
    ],
  },
  {
    id: 'ch3-t12',
    chapterId: 'ch3',
    number: '3.12',
    title: 'Implicit Differentiation',
    shortSummary: 'Differentiating F(x, y) = 0 directly via chain rule and via the −Fx/Fy formula.',
    pdfPages: 'Book pp. 142',
    blocks: [
      { type: 'heading', text: 'What Is an Implicit Relation and Why Treat $y$ as $y(x)$?' },
      {
        type: 'paragraph',
        text: String.raw`Curves such as a circle ($x^2 + y^2 = 25$) or the Folium of Descartes ($x^3 + y^3 = 3xy$) are given as equations $F(x, y) = 0$, where $y$ is tangled together with $x$ rather than isolated. Even without solving for $y$, we can zoom into a local arc of the curve and view $y$ as an unknown differentiable function $y = y(x)$.`,
      },
      {
        type: 'paragraph',
        text: String.raw`That single idea explains the entire technique: when differentiating with respect to $x$, terms involving only $x$ behave as usual, while any term containing $y$ is a composite function and therefore picks up a factor of $y'$ (that is, $\frac{dy}{dx}$) by the Chain Rule:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\frac{d}{dx}(y^n) &= n y^{n-1} \cdot y' \\[4pt]
\frac{d}{dx}(xy) &= 1\cdot y + x\cdot y' = y + xy' \qquad (\text{product rule}) \\[4pt]
\frac{d}{dx}(\sin y) &= (\cos y) \cdot y'
\end{aligned}`,
        caption: String.raw`Because $y = y(x)$, every derivative of a $y$-expression includes the chain-rule factor $y'$.`,
      },
      { type: 'heading', text: 'Method 1: Direct Chain Rule' },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`Differentiate both sides of $F(x, y) = 0$ with respect to $x$, attaching $y'$ whenever you differentiate a $y$-term.`,
          String.raw`Collect every term containing $y'$ on one side of the equation and all remaining terms on the other.`,
          String.raw`Factor out $y'$ and divide by its coefficient to isolate $y'$.`,
        ],
      },
      { type: 'heading', text: 'Method 2: Partial-Derivative Shortcut' },
      {
        type: 'paragraph',
        text: String.raw`Alternatively, picture $F(x, y) = 0$ as a level curve where $F$ stays constant at $0$. A small step in $x$ shifts $F$ by $F_x$, while the matching shift in $y$ changes $F$ by $F_y \cdot y'$. Because the total change along the curve is zero, $F_x + F_y y' = 0$.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Implicit Differentiation Formula (Partial-Derivative Shortcut)',
        body: [
          String.raw`Here $F_x = \frac{\partial F}{\partial x}$ (differentiate holding $y$ constant) and $F_y = \frac{\partial F}{\partial y}$ (differentiate holding $x$ constant). The condition $F_y \neq 0$ guarantees that $y = y(x)$ exists locally near that point.`,
        ],
        latex: String.raw`\frac{dy}{dx} = y' = -\frac{F_x}{F_y} \qquad (F_y \neq 0)`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Watch the Minus Sign and Move All Terms to One Side',
        body: [
          String.raw`Before applying $-\frac{F_x}{F_y}$, move every term to a single side so the equation reads $F(x, y) = 0$, and never drop the leading minus sign. Leaving terms split across both sides is the most common source of sign errors.`,
        ],
      },
      { type: 'heading', text: 'Comparing the Two Methods' },
      {
        type: 'table',
        headers: ['Feature', 'Direct Chain Rule', String.raw`Partial-Derivative Shortcut ($-F_x/F_y$)`],
        rows: [
          ['Intuition', String.raw`Every $y$-term picks up a $y'$ factor.`, String.raw`Hold one variable constant at a time.`],
          ['Speed', String.raw`Comfortable on short equations.`, String.raw`Very fast on long multi-term polynomials.`],
          ['Second derivative', String.raw`You can differentiate the $y'$ equation again.`, String.raw`Ideal for rapidly finding and checking $y'$.`],
        ],
        caption: String.raw`Solving with one method and double-checking with the other is the safest exam habit.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'When Only $x = x_0$ Is Given, Find $y_0$ First',
        body: [
          String.raw`Because $y'$ usually depends on both $x$ and $y$, whenever a problem specifies only $x = x_0$, plug $x_0$ into the original relation $F(x_0, y) = 0$ first to find the corresponding $y_0$ value(s). A single $x_0$ may match multiple $y_0$ values (such as the top and bottom halves of a circle).`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t12-ex-01',
        title: 'General Quadratic Curve: Both Methods Side by Side',
        problem: String.raw`Find $y'$ for the implicit relation $x^2 + y^2 - 3xy + x - y = 0$ using both the direct Chain Rule method and the partial-derivative shortcut.`,
        steps: [
          String.raw`Method 1 (Direct Chain Rule): Differentiate both sides with respect to $x$, applying the Product Rule to $-3xy$ and the Chain Rule to $y^2$: $2x + 2yy' - 3y - 3xy' + 1 - y' = 0$.`,
          String.raw`Group the $y'$ terms on the left and move all other terms to the right: $(2y - 3x - 1)y' = -2x + 3y - 1$.`,
          String.raw`Divide by $2y - 3x - 1$ (assuming it is nonzero): $y' = \frac{3y - 2x - 1}{2y - 3x - 1}$.`,
          String.raw`Method 2 (Shortcut): For $F(x, y) = x^2 + y^2 - 3xy + x - y$, we have $F_x = 2x - 3y + 1$ and $F_y = 2y - 3x - 1$. Thus $y' = -\frac{F_x}{F_y} = -\frac{2x - 3y + 1}{2y - 3x - 1} = \frac{3y - 2x - 1}{2y - 3x - 1}$, matching Method 1 identically.`,
        ],
        finalAnswer: String.raw`$y' = \dfrac{3y - 2x - 1}{2y - 3x - 1} \quad (2y - 3x - 1 \neq 0)$`,
      },
      {
        id: 'ch3-t12-ex-02',
        title: 'Folium of Descartes',
        problem: String.raw`Find $y'$ for the Folium of Descartes $x^3 + y^3 = 3xy$ by both methods, then compute the tangent slope at $\left(\frac{3}{2}, \frac{3}{2}\right)$.`,
        steps: [
          String.raw`Direct method: Differentiate both sides with respect to $x$ to get $3x^2 + 3y^2 y' = 3y + 3xy'$. Divide every term by $3$: $x^2 + y^2 y' = y + xy'$.`,
          String.raw`Collect $y'$ terms: $(y^2 - x)y' = y - x^2 \implies y' = \frac{y - x^2}{y^2 - x}$ ($y^2 \neq x$).`,
          String.raw`Shortcut check: Setting $F(x, y) = x^3 + y^3 - 3xy = 0$ gives $F_x = 3x^2 - 3y$ and $F_y = 3y^2 - 3x$, so $y' = -\frac{3x^2 - 3y}{3y^2 - 3x} = \frac{y - x^2}{y^2 - x}$.`,
          String.raw`Verify $\left(\frac{3}{2}, \frac{3}{2}\right)$ lies on the curve: $\left(\frac{3}{2}\right)^3 + \left(\frac{3}{2}\right)^3 = \frac{27}{4} = 3\cdot\frac{3}{2}\cdot\frac{3}{2}$. Its slope is $y' = \frac{3/2 - 9/4}{9/4 - 3/2} = \frac{-3/4}{3/4} = -1$.`,
        ],
        finalAnswer: String.raw`$y' = \dfrac{y - x^2}{y^2 - x}, \quad m\!\left(\dfrac{3}{2}, \dfrac{3}{2}\right) = -1$`,
      },
      {
        id: 'ch3-t12-ex-03',
        title: 'Trigonometric Implicit Equation',
        problem: String.raw`Find $y'$ from the relation $x = y + \tan y$ and evaluate it when $y = \frac{\pi}{4}$.`,
        steps: [
          String.raw`Differentiate both sides with respect to $x$, using $(\tan y)' = (1 + \tan^2 y)y'$: $1 = y' + (1 + \tan^2 y)y'$.`,
          String.raw`Factor out $y'$: $1 = (2 + \tan^2 y)y'$. Note that $2 + \tan^2 y \ge 2 > 0$, so the denominator never vanishes.`,
          String.raw`Shortcut verification: $F(x, y) = y + \tan y - x = 0$ yields $F_x = -1$ and $F_y = 1 + \sec^2 y = 2 + \tan^2 y$, giving $y' = -\frac{-1}{2 + \tan^2 y} = \frac{1}{2 + \tan^2 y}$.`,
          String.raw`At $y = \frac{\pi}{4}$, $\tan\!\left(\frac{\pi}{4}\right) = 1$, so $y' = \frac{1}{2 + 1^2} = \frac{1}{3}$.`,
        ],
        finalAnswer: String.raw`$y' = \dfrac{1}{2 + \tan^2 y}, \quad y'\big|_{y=\pi/4} = \dfrac{1}{3}$`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t12-try-01',
        difficulty: 'Temel',
        prompt: String.raw`For the astroid $x^{2/3} + y^{2/3} = 4$, express $y'$ in terms of $x$ and $y$ ($x \neq 0$).`,
        hint: String.raw`Apply the Power and Chain Rules to both terms; the factor $\frac{2}{3}$ cancels out.`,
        answer: String.raw`$y' = -\sqrt[3]{\dfrac{y}{x}}$`,
        steps: [
          String.raw`Differentiating with respect to $x$ gives $\frac{2}{3}x^{-1/3} + \frac{2}{3}y^{-1/3} y' = 0$.`,
          String.raw`Divide by $\frac{2}{3}$ and isolate $y'$: $y^{-1/3} y' = -x^{-1/3}$.`,
          String.raw`Multiply both sides by $y^{1/3}$: $y' = -\frac{y^{1/3}}{x^{1/3}} = -\sqrt[3]{\frac{y}{x}}$.`,
        ],
      },
      {
        id: 'ch3-t12-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Find $y'(0)$ for the function $y = f(x)$ defined implicitly by $4xy^2 + x^3 + 2y - 4 = 0$.`,
        hint: String.raw`First substitute $x = 0$ into the equation to find $y$, then differentiate implicitly.`,
        answer: String.raw`$y'(0) = -8$`,
        steps: [
          String.raw`Setting $x = 0$ in the original equation gives $0 + 0 + 2y - 4 = 0 \implies y = 2$.`,
          String.raw`Differentiating implicitly with respect to $x$: $(4y^2 + 8xyy') + 3x^2 + 2y' = 0$.`,
          String.raw`Substituting $x = 0$ and $y = 2$: $4(4) + 0 + 0 + 2y' = 0 \implies 16 + 2y' = 0 \implies y'(0) = -8$.`,
        ],
      },
      {
        id: 'ch3-t12-try-03',
        difficulty: 'İleri',
        prompt: String.raw`Compute $y'(1)$ for the relation $e^{xy} + 3y + y\ln x = 2x - 1$ ($x > 0$).`,
        hint: String.raw`At $x = 1$, notice that $h(y) = e^y + 3y$ is strictly increasing, which guarantees a unique solution for $y$.`,
        answer: String.raw`$y'(1) = \dfrac{1}{2}$`,
        steps: [
          String.raw`At $x = 1$, since $\ln 1 = 0$, the equation reduces to $e^y + 3y = 1$. Because $h(y) = e^y + 3y$ is strictly increasing ($h'(y) = e^y + 3 > 0$) and $h(0) = 1$, the unique solution is $y = 0$.`,
          String.raw`Differentiate implicitly with respect to $x$: $e^{xy}(y + xy') + 3y' + y'\ln x + \frac{y}{x} = 2$.`,
          String.raw`Substitute $x = 1$ and $y = 0$: $e^0(0 + y') + 3y' + 0 + 0 = 2 \implies 4y' = 2 \implies y'(1) = \frac{1}{2}$.`,
        ],
      },
    ],
  },
  {
    id: 'ch3-t13',
    chapterId: 'ch3',
    number: '3.13',
    title: 'Higher-Order Derivatives',
    shortSummary: 'Patterns for n-th derivatives, Leibniz product rule, and second parametric derivatives.',
    pdfPages: 'Book pp. 143–149',
    blocks: [
      { type: 'heading', text: 'Derivatives of Derivatives and Notation' },
      {
        type: 'paragraph',
        text: String.raw`The first derivative $y' = f'(x)$ of a function $y = f(x)$ is itself a function. If $y'$ is differentiable, its derivative is called the second derivative. Repeating this process produces the third, fourth, and in general the $n$-th derivative. In physics, if $s(t)$ is position, then $s'$ is velocity, $s''$ is acceleration, and $s'''$ is jerk.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\text{1st derivative:} \quad & y' = f'(x) = \frac{dy}{dx} \\[4pt]
\text{2nd derivative:} \quad & y'' = f''(x) = \frac{d}{dx}\!\left(\frac{dy}{dx}\right) = \frac{d^2y}{dx^2} \\[4pt]
\text{3rd derivative:} \quad & y''' = f'''(x) = \frac{d^3y}{dx^3} \\[4pt]
n\text{-th derivative:} \quad & y^{(n)} = f^{(n)}(x) = \frac{d}{dx}\!\left(\frac{d^{n-1}y}{dx^{n-1}}\right) = \frac{d^n y}{dx^n}
\end{aligned}`,
        caption: String.raw`For $n \ge 4$, primes become awkward to count, so the order is placed in parentheses.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Notation Distinction: $y^{(n)}$ Is Not $y^n$',
        body: [
          String.raw`Parentheses in $y^{(n)}$ denote the $n$-th derivative, whereas $y^n$ denotes the $n$-th power of $y$. Likewise, $\frac{d^2y}{dx^2}$ is the second derivative operator applied to $y$ and must never be confused with $\left(\frac{dy}{dx}\right)^2$.`,
        ],
      },
      { type: 'heading', text: 'Derivatives of Powers and Factorials' },
      {
        type: 'paragraph',
        text: String.raw`Each derivative of a monomial $x^k$ ($k \in \mathbb{N}$) drops the exponent by $1$ and multiplies by the old exponent. Hence the $k$-th derivative is the constant $k!$, and every derivative beyond order $k$ vanishes. That single fact makes the Leibniz rule extraordinarily efficient.`,
      },
      {
        type: 'formula',
        latex: String.raw`\frac{d^n}{dx^n}(x^k) = \begin{cases}
\dfrac{k!}{(k-n)!} x^{k-n}, & 0 \le n < k \\[6pt]
k!, & n = k \\[6pt]
0, & n > k
\end{cases}`,
        caption: String.raw`Higher-order derivatives of a polynomial eventually collapse to zero.`,
      },
      { type: 'heading', text: 'Discovering $n$-th Derivative Patterns' },
      {
        type: 'paragraph',
        text: String.raw`Rather than memorizing formulas blindly, write down the first $3$ or $4$ derivatives in a column and track three things: the sign, the growing coefficient (factorial or power), and any phase shift. For $f(x) = \ln x$:`,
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
        caption: String.raw`Each step flips the sign, increases the denominator power by $1$, and multiplies in the next integer.`,
      },
      {
        type: 'paragraph',
        text: String.raw`For sine and cosine, every differentiation shifts the phase angle forward by $\frac{\pi}{2}$ radians because $\cos \theta = \sin\!\left(\theta + \frac{\pi}{2}\right)$ and $-\sin \theta = \cos\!\left(\theta + \frac{\pi}{2}\right)$, while the Chain Rule supplies an extra factor of $a$ each time:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\text{Sine:} \quad & \frac{d^n}{dx^n}\big[\sin(ax)\big] = a^n \sin\!\left(ax + n\frac{\pi}{2}\right) \\[6pt]
\text{Cosine:} \quad & \frac{d^n}{dx^n}\big[\cos(ax)\big] = a^n \cos\!\left(ax + n\frac{\pi}{2}\right)
\end{aligned}`,
        caption: String.raw`A $\frac{\pi}{2}$ phase shift repeats every four derivatives (one full $2\pi$ turn).`,
      },
      {
        type: 'paragraph',
        text: String.raw`For rational functions, decomposing into partial fractions turns a hard $n$-th derivative into a sum of simple $\frac{1}{ax+b}$ pieces. The standard patterns are summarized below:`,
      },
      {
        type: 'table',
        headers: ['Function $f(x)$', '$n$-th Derivative $f^{(n)}(x)$', 'Condition'],
        rows: [
          [String.raw`$e^{ax}$`, String.raw`$a^n e^{ax}$`, String.raw`$n \ge 0$`],
          [String.raw`$\sin(ax)$`, String.raw`$a^n \sin\!\left(ax + n\frac{\pi}{2}\right)$`, String.raw`$n \ge 0$`],
          [String.raw`$\cos(ax)$`, String.raw`$a^n \cos\!\left(ax + n\frac{\pi}{2}\right)$`, String.raw`$n \ge 0$`],
          [String.raw`$\dfrac{1}{ax + b}$`, String.raw`$(-1)^n \dfrac{n!\, a^n}{(ax + b)^{n+1}}$`, String.raw`$n \ge 0, \; ax+b \neq 0$`],
          [String.raw`$\ln(ax + b)$`, String.raw`$(-1)^{n-1} \dfrac{(n-1)!\, a^n}{(ax + b)^n}$`, String.raw`$n \ge 1, \; ax+b > 0$`],
          [String.raw`$\sqrt{x}$`, String.raw`$(-1)^{n-1} \dfrac{1\cdot 3 \cdots (2n-3)}{2^n}\, x^{-(2n-1)/2}$`, String.raw`$n \ge 2, \; x > 0$`],
        ],
        caption: String.raw`Reference table of standard $n$-th derivative formulas.`,
      },
      { type: 'heading', text: 'The Leibniz Product Formula' },
      {
        type: 'paragraph',
        text: String.raw`When we differentiate a product $uv$ once and twice, the coefficients mirror the binomial expansion $(u + v)^n$ exactly. This observation generalizes cleanly into the Leibniz rule:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
n = 1: \quad (uv)' &= u'v + uv' = \binom{1}{0}u^{(0)}v^{(1)} + \binom{1}{1}u^{(1)}v^{(0)} \\[6pt]
n = 2: \quad (uv)'' &= (u'v + uv')' = u''v + u'v' + u'v' + uv'' \\
&= \binom{2}{0}u^{(0)}v^{(2)} + \binom{2}{1}u^{(1)}v^{(1)} + \binom{2}{2}u^{(2)}v^{(0)}
\end{aligned}`,
        caption: String.raw`Repeated application of the Product Rule produces Pascal's triangle coefficients ($1, 1$; $1, 2, 1$; ...).`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Leibniz Product Rule',
        body: [
          String.raw`If $u(x)$ and $v(x)$ are both $n$-times differentiable, the $n$-th derivative of their product uses binomial coefficients $\binom{n}{k} = \frac{n!}{k!(n-k)!}$, with the convention $u^{(0)} = u$ and $v^{(0)} = v$.`,
          String.raw`Key strategy: Whenever one factor is a polynomial, assign it to $u(x)$. Once $k$ exceeds the degree of that polynomial, all remaining terms vanish—reducing even a 25th or 30th derivative to just 3 or 4 terms.`,
        ],
        latex: String.raw`(u \cdot v)^{(n)} = \sum_{k=0}^{n} \binom{n}{k}\, u^{(k)}\, v^{(n-k)}`,
      },
      { type: 'heading', text: 'Second Derivatives of Implicit Functions' },
      {
        type: 'paragraph',
        text: String.raw`To compute $y''$ from $F(x, y) = 0$, first solve for $y'$, differentiate that expression with respect to $x$ again, and then substitute the known expression (or numerical value) for $y'$.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: String.raw`Always Check Whether $y'$ Exists First`,
        body: [
          String.raw`For example, on $x^3 + 2y^2 - 3xy - 4y + 2 = 0$, setting $x = 0$ yields $2(y - 1)^2 = 0 \implies y = 1$. However, the denominator of $y' = \frac{3y - 3x^2}{4y - 3x - 4}$ equals $4 - 0 - 4 = 0$ at $(0, 1)$. Because $y'$ does not exist there, $y''$ cannot exist either.`,
        ],
      },
      { type: 'heading', text: 'The Parametric Second-Derivative Trap' },
      {
        type: 'paragraph',
        text: String.raw`Because $\frac{dy}{dx} = \frac{\dot{y}}{\dot{x}}$, it is very tempting to guess that the second derivative equals $\frac{\ddot{y}}{\ddot{x}}$. That guess is false! The second derivative differentiates $y'$ with respect to $x$ (not with respect to $t$), so we must apply the parametric derivative rule from Section 3.11 a second time:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\frac{d^2y}{dx^2} &= \frac{d}{dx}(y') = \frac{\dfrac{d}{dt}(y')}{\dfrac{dx}{dt}} = \frac{\dfrac{d}{dt}\!\left(\dfrac{\dot{y}}{\dot{x}}\right)}{\dot{x}} \\[8pt]
&= \frac{\dfrac{\ddot{y}\,\dot{x} - \dot{y}\,\ddot{x}}{(\dot{x})^2}}{\dot{x}} = \frac{\dot{x}\,\ddot{y} - \ddot{x}\,\dot{y}}{(\dot{x})^3} \qquad (\dot{x} \neq 0)
\end{aligned}`,
        caption: String.raw`The Quotient Rule creates $(\dot{x})^2$, and dividing by $\dot{x}$ again produces $(\dot{x})^3$ in the denominator.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Critical Trap: $\dfrac{d^2y}{dx^2} \neq \dfrac{\ddot{y}}{\ddot{x}}$',
        body: [
          String.raw`The ratio $\ddot{y}/\ddot{x}$ only divides the two acceleration components; it does not even guarantee the right sign for concavity. The ellipse worked example below demonstrates this discrepancy directly.`,
        ],
      },
      { type: 'heading', text: 'Quick Tool Selection Guide' },
      {
        type: 'table',
        headers: ['Expression Type', 'Recommended Technique'],
        rows: [
          [String.raw`$\ln(ax+b)$, $\sin(ax)$, $\frac{1}{ax+b}$`, String.raw`Spot the pattern from the first 3–4 derivatives`],
          [String.raw`$\frac{x}{x^2-1}$, $\ln(x^2+x-2)$`, String.raw`Partial fractions or log-sum expansion`],
          [String.raw`$x^2\sin x$, $e^x(x^2+3)$, $x^4\ln x$`, String.raw`Leibniz rule ($u =$ polynomial)`],
          [String.raw`$x = u(t), \; y = v(t)$`, String.raw`$\dfrac{\dot{x}\ddot{y} - \ddot{x}\dot{y}}{(\dot{x})^3}$ formula`],
        ],
        caption: String.raw`Choosing the fastest method for higher-order derivatives.`,
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t13-ex-01',
        title: '$n$-th Derivative via Partial Fractions',
        problem: String.raw`Find the $n$-th derivative of $f(x) = \dfrac{x}{x^2 - 1}$ ($x \neq \pm 1$) and evaluate $f^{(n)}(0)$ for odd and even values of $n$.`,
        steps: [
          String.raw`Factor the denominator and decompose into partial fractions: $\frac{x}{(x-1)(x+1)} = \frac{1}{2}\left(\frac{1}{x - 1} + \frac{1}{x + 1}\right)$. (Check: $\frac{(x+1)+(x-1)}{2(x^2-1)} = \frac{x}{x^2-1}$.)`,
          String.raw`Apply $\frac{d^n}{dx^n}\!\left(\frac{1}{x + c}\right) = (-1)^n \frac{n!}{(x + c)^{n+1}}$ to both fractions: $f^{(n)}(x) = \frac{(-1)^n n!}{2}\left[\frac{1}{(x - 1)^{n+1}} + \frac{1}{(x + 1)^{n+1}}\right]$.`,
          String.raw`Evaluate at $x = 0$: $f^{(n)}(0) = \frac{(-1)^n n!}{2}\left[\frac{1}{(-1)^{n+1}} + 1\right] = \frac{(-1)^n n!}{2}\left[(-1)^{n+1} + 1\right]$.`,
          String.raw`If $n$ is odd, then $n+1$ is even, so $(-1)^{n+1} = 1$ and $(-1)^n = -1$, yielding $f^{(n)}(0) = \frac{-n!(2)}{2} = -n!$. If $n$ is even, $(-1)^{n+1} = -1$, so the bracket vanishes and $f^{(n)}(0) = 0$. (Consistent with $f$ being an odd function!)`,
        ],
        finalAnswer: String.raw`$f^{(n)}(x) = \dfrac{(-1)^n n!}{2}\left[\dfrac{1}{(x-1)^{n+1}} + \dfrac{1}{(x+1)^{n+1}}\right], \quad f^{(n)}(0) = \begin{cases} -n!, & n \text{ odd} \\ 0, & n \text{ even} \end{cases}$`,
      },
      {
        id: 'ch3-t13-ex-02',
        title: 'Leibniz Rule: $(x^2 \sin x)^{(30)}$',
        problem: String.raw`Use the Leibniz product rule to compute the 30th derivative $f^{(30)}(x)$ of $f(x) = x^2 \sin x$.`,
        steps: [
          String.raw`Choose the polynomial factor $u(x) = x^2$ and $v(x) = \sin x$. Because $u' = 2x$, $u'' = 2$, and $u^{(k)} = 0$ for all $k \ge 3$, only the terms $k = 0, 1, 2$ survive.`,
          String.raw`Write those three terms: $f^{(30)}(x) = \binom{30}{0} x^2 (\sin x)^{(30)} + \binom{30}{1}(2x)(\sin x)^{(29)} + \binom{30}{2}(2)(\sin x)^{(28)}$.`,
          String.raw`Compute the sine derivatives via the $n\frac{\pi}{2}$ phase shift: $(\sin x)^{(28)} = \sin(x + 14\pi) = \sin x$, $(\sin x)^{(29)} = \sin\!\left(x + 14\pi + \frac{\pi}{2}\right) = \cos x$, and $(\sin x)^{(30)} = \sin(x + 15\pi) = -\sin x$.`,
          String.raw`Substitute the binomial coefficients $\binom{30}{0}=1$, $\binom{30}{1}=30$, $\binom{30}{2}=\frac{30\cdot 29}{2}=435$: $f^{(30)}(x) = -x^2\sin x + 60x\cos x + 870\sin x$.`,
        ],
        finalAnswer: String.raw`$f^{(30)}(x) = -x^2\sin x + 60x\cos x + 870\sin x$`,
      },
      {
        id: 'ch3-t13-ex-03',
        title: 'Leibniz Rule: $(e^x (x^2 + 3))^{(25)}$',
        problem: String.raw`Use the Leibniz rule to find $g^{(25)}(x)$ for $g(x) = e^x(x^2 + 3)$.`,
        steps: [
          String.raw`Set $u(x) = x^2 + 3$ and $v(x) = e^x$. Then $v^{(m)}(x) = e^x$ for all $m \ge 0$, while $u' = 2x$, $u'' = 2$, and $u^{(k)} = 0$ for $k \ge 3$.`,
          String.raw`Expand the surviving three terms: $g^{(25)}(x) = \binom{25}{0}(x^2 + 3)e^x + \binom{25}{1}(2x)e^x + \binom{25}{2}(2)e^x$.`,
          String.raw`Evaluate the binomial coefficients: $\binom{25}{0} = 1$, $\binom{25}{1} = 25$, and $\binom{25}{2} = \frac{25\cdot 24}{2} = 300$.`,
          String.raw`Factor out $e^x$ and combine like terms: $g^{(25)}(x) = e^x\big((x^2 + 3) + 50x + 600\big) = e^x(x^2 + 50x + 603)$.`,
        ],
        finalAnswer: String.raw`$g^{(25)}(x) = e^x(x^2 + 50x + 603)$`,
      },
      {
        id: 'ch3-t13-ex-04',
        title: 'Second Parametric Derivative vs. the Common Trap',
        problem: String.raw`For the ellipse $\begin{cases} x = 4\cos t \\ y = 3\sin t \end{cases}$, compute $\frac{d^2y}{dx^2}$ at $t = \frac{\pi}{4}$ and compare it with the incorrect ratio $\frac{\ddot{y}}{\ddot{x}}$.`,
        steps: [
          String.raw`Find the first and second parameter derivatives: $\dot{x} = -4\sin t$, $\ddot{x} = -4\cos t$; $\dot{y} = 3\cos t$, $\ddot{y} = -3\sin t$.`,
          String.raw`Apply the true formula: $\frac{d^2y}{dx^2} = \frac{\dot{x}\ddot{y} - \ddot{x}\dot{y}}{(\dot{x})^3} = \frac{(-4\sin t)(-3\sin t) - (-4\cos t)(3\cos t)}{(-4\sin t)^3} = \frac{12(\sin^2 t + \cos^2 t)}{-64\sin^3 t} = -\frac{3}{16\sin^3 t}$.`,
          String.raw`At $t = \frac{\pi}{4}$, $\sin\!\left(\frac{\pi}{4}\right) = \frac{\sqrt{2}}{2}$ and $\sin^3\!\left(\frac{\pi}{4}\right) = \frac{\sqrt{2}}{4}$, so $y''\!\left(\frac{\pi}{4}\right) = -\frac{3}{16}\cdot\frac{4}{\sqrt{2}} = -\frac{3}{4\sqrt{2}} = -\frac{3\sqrt{2}}{8}$.`,
          String.raw`Comparison: The wrong ratio $\frac{\ddot{y}}{\ddot{x}} = \frac{-3\sin t}{-4\cos t} = \frac{3}{4}\tan t$ evaluates to $+\frac{3}{4}$ at $t = \frac{\pi}{4}$. Yet the upper half of the ellipse is concave down, so $y''$ must be negative—only the true formula produces the right sign and magnitude.`,
        ],
        finalAnswer: String.raw`$\dfrac{d^2y}{dx^2}\bigg|_{t=\pi/4} = -\dfrac{3\sqrt{2}}{8}$`,
      },
      {
        id: 'ch3-t13-ex-05',
        title: 'Second Implicit Derivative',
        problem: String.raw`Compute the second derivative $y''(1)$ for the function $y = f(x)$ defined implicitly by $x^3 + y^3 + 3xy + 3y^2 + 6x + 6y = 0$.`,
        steps: [
          String.raw`First substitute $x = 1$ to find $y$: $1 + y^3 + 3y + 3y^2 + 6 + 6y = 0 \implies (y + 1)^3 + 6(y + 1) = 0 \implies (y + 1)\big[(y + 1)^2 + 6\big] = 0$. Because $(y + 1)^2 + 6 > 0$, the unique real root is $y = -1$.`,
          String.raw`Differentiate implicitly with respect to $x$: $3x^2 + 3y^2 y' + 3y + 3xy' + 6yy' + 6 + 6y' = 0$. Divide by $3$ and isolate $y'$: $y' = -\frac{x^2 + y + 2}{y^2 + x + 2y + 2}$.`,
          String.raw`Evaluate at $(1, -1)$: $y'(1) = -\frac{1 - 1 + 2}{1 + 1 - 2 + 2} = -\frac{2}{2} = -1$.`,
          String.raw`Differentiate $y'$ with the Quotient Rule: $y'' = -\frac{(2x + y')(y^2 + x + 2y + 2) - (2yy' + 1 + 2y')(x^2 + y + 2)}{(y^2 + x + 2y + 2)^2}$. Substituting $x = 1$, $y = -1$, and $y' = -1$ gives $y''(1) = -\frac{(2 - 1)(2) - (2 + 1 - 2)(2)}{2^2} = -\frac{2 - 2}{4} = 0$.`,
        ],
        finalAnswer: String.raw`$y''(1) = 0$`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t13-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Find a general formula for the $n$-th derivative $f^{(n)}(x)$ ($n \ge 1$) of $f(x) = \ln(3x + 2)$ ($x > -\frac{2}{3}$).`,
        hint: String.raw`Write down the first three derivatives and track the factor of $3$ from the Chain Rule along with the alternating signs.`,
        answer: String.raw`$f^{(n)}(x) = (-1)^{n-1}\dfrac{3^n (n-1)!}{(3x + 2)^n}$`,
        steps: [
          String.raw`$f'(x) = \frac{3}{3x+2} = 3(3x+2)^{-1}$, $f''(x) = -3^2(3x+2)^{-2}$, and $f'''(x) = 2\cdot 3^3(3x+2)^{-3}$.`,
          String.raw`Generalizing the pattern gives sign $(-1)^{n-1}$, factorial $(n-1)!$, power $3^n$, and denominator $(3x+2)^n$.`,
          String.raw`Therefore $f^{(n)}(x) = (-1)^{n-1}\frac{3^n(n-1)!}{(3x+2)^n}$ for $n \ge 1$.`,
        ],
      },
      {
        id: 'ch3-t13-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Determine the 20th-order expression $f^{(20)}(x)$ for the product $x\cos(2x)$ via a Leibniz expansion.`,
        hint: String.raw`Pick $u = x$ and $v = \cos(2x)$; only the $k = 0$ and $k = 1$ terms are nonzero.`,
        answer: String.raw`$f^{(20)}(x) = 2^{20}(x\cos 2x + 10\sin 2x)$`,
        steps: [
          String.raw`Since $u = x$, $u' = 1$, and $u^{(k)} = 0$ for $k \ge 2$, we get $f^{(20)}(x) = \binom{20}{0}x\,(\cos 2x)^{(20)} + \binom{20}{1}(1)(\cos 2x)^{(19)}$.`,
          String.raw`Using phase shifts: $(\cos 2x)^{(20)} = 2^{20}\cos(2x + 10\pi) = 2^{20}\cos 2x$ and $(\cos 2x)^{(19)} = 2^{19}\cos\!\left(2x + 8\pi + \frac{3\pi}{2}\right) = 2^{19}\sin 2x$.`,
          String.raw`Combine both terms: $f^{(20)}(x) = 2^{20}x\cos 2x + 20\cdot 2^{19}\sin 2x = 2^{20}(x\cos 2x + 10\sin 2x)$.`,
        ],
      },
      {
        id: 'ch3-t13-try-03',
        difficulty: 'Orta',
        prompt: String.raw`For the parametric curve $\begin{cases} x = e^t \\ y = e^{-t} \end{cases}$, compute $\frac{dy}{dx}$ and $\frac{d^2y}{dx^2}$ at $t = 0$.`,
        hint: String.raw`Use $\frac{\dot{x}\ddot{y} - \ddot{x}\dot{y}}{(\dot{x})^3}$ for the second derivative, then verify with $y = \frac{1}{x}$.`,
        answer: String.raw`$y'(0) = -1, \quad y''(0) = 2$`,
        steps: [
          String.raw`Derivatives: $\dot{x} = e^t$, $\ddot{x} = e^t$; $\dot{y} = -e^{-t}$, $\ddot{y} = e^{-t}$.`,
          String.raw`First derivative: $y' = \frac{-e^{-t}}{e^t} = -e^{-2t} \implies y'(0) = -1$.`,
          String.raw`Second derivative: $y'' = \frac{e^t(e^{-t}) - e^t(-e^{-t})}{(e^t)^3} = \frac{1 + 1}{e^{3t}} = 2e^{-3t} \implies y''(0) = 2$.`,
        ],
      },
      {
        id: 'ch3-t13-try-04',
        difficulty: 'İleri',
        prompt: String.raw`Using the Leibniz rule, compute and simplify $f^{(5)}(x)$ for $f(x) = x^4 \ln x$ ($x > 0$).`,
        hint: String.raw`Take $u = x^4$ and $v = \ln x$; evaluate $(\ln x)^{(m)} = (-1)^{m-1}\frac{(m-1)!}{x^m}$ for $m = 1, 2, 3, 4, 5$.`,
        answer: String.raw`$f^{(5)}(x) = \dfrac{24}{x} = \dfrac{4!}{x}$`,
        steps: [
          String.raw`With $u = x^4$, $u' = 4x^3$, $u'' = 12x^2$, $u''' = 24x$, $u^{(4)} = 24$, and $u^{(5)} = 0$, only $k = 0, 1, 2, 3, 4$ remain.`,
          String.raw`List the log derivatives: $(\ln x)^{(5)} = \frac{24}{x^5}$, $(\ln x)^{(4)} = -\frac{6}{x^4}$, $(\ln x)''' = \frac{2}{x^3}$, $(\ln x)'' = -\frac{1}{x^2}$, and $(\ln x)' = \frac{1}{x}$.`,
          String.raw`Multiply by the binomial coefficients ($1, 5, 10, 10, 5$): $f^{(5)}(x) = \frac{1\cdot 24}{x} + \frac{5\cdot 4(-6)}{x} + \frac{10\cdot 12(2)}{x} + \frac{10\cdot 24(-1)}{x} + \frac{5\cdot 24(1)}{x}$.`,
          String.raw`Sum the numerators: $24 - 120 + 240 - 240 + 120 = 24$, giving $f^{(5)}(x) = \frac{24}{x} = \frac{4!}{x}$.`,
        ],
      },
    ],
  },
];
