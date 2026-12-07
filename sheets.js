window.SHEETS={
1:String.raw`## Algebra: how to attack
- Name the unknown, write one equation, solve, check with the choices.
## Numbers, functions, inequalities
- $N\subset W\subset Z\subset Q\subset R\subset C$. Rational means $p/q$, $q\ne0$.
- Integers from $a$ to $b$: $b-a+1$. Sum $1..n=\frac{n(n+1)}{2}$.
- $(f\circ g)(x)=f(g(x))$: inside first.
- $[\ ]$ includes the end, $(\ )$ excludes it.
- $|x|<a:\ -a<x<a$. $|x|>a:\ x<-a$ or $x>a$.
- Flip the sign only when multiplying or dividing by a negative.
- Domain: $\sqrt g$ needs $g\ge0$; $1/g$ needs $g\ne0$; $\ln g$ needs $g>0$.
- Degree: $\deg(pq)=\deg p+\deg q$.
- $GCF\cdot LCM=ab$. Divisors of $p^a q^b$: $(a+1)(b+1)$.
## Exponents, logs, quadratics
- $a^0=1,\ a^{-n}=1/a^n,\ a^{m/n}=\sqrt[n]{a^m}$.
- $x^{m/n}=N\Rightarrow x=N^{n/m}$.
- $\log xy=\log x+\log y$, $\log\frac xy=\log x-\log y$, $\log x^n=n\log x$.
- Radical equations: square, then test for false roots.
- $P(x)\div(x-r)$ leaves $P(r)$. $P(r)=0$ means $(x-r)$ is a factor.
- $x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$. Zero discriminant: double root.
- $x_1+x_2=-b/a,\ x_1x_2=c/a$. New equation: $x^2-Sx+P=0$.
## Progressions and means
- AP: $a_n=a_1+(n-1)d,\ S=\frac n2(a_1+a_n)$. Three terms: $a-d,a,a+d$.
- GP: $a_n=a_1r^{n-1},\ S_n=\frac{a_1(1-r^n)}{1-r},\ S_\infty=\frac{a_1}{1-r}$. Also $S=\frac{rl-a}{r-1}$ and $b^2=ac$.
- HP: take reciprocals, solve as AP, invert back.
- $AM=\frac{a+b}2,\ GM=\sqrt{ab},\ HM=\frac{2ab}{a+b},\ GM^2=AM\cdot HM$.
- $\sum k^2=\frac{n(n+1)(2n+1)}6,\ \sum k^3=\left[\frac{n(n+1)}2\right]^2$.
- Bouncing ball: $S=h+\frac{2hr}{1-r}$.
## Percent, ratio, variation, digits
- % change $=\frac{new-old}{old}\times100$.
- Mean proportional $\sqrt{ab}$; third proportional $b^2/a$.
- Direct $y=kx$; inverse $y=k/x$; joint: multiply. Find $k$ first.
- Two digits $10t+u$; reversal difference $9(t-u)$. Three digits: $99(a-c)$.
## Age, mixture, investment
- Age difference never changes.
- Mixture: $A_1c_1+A_2c_2=(A_1+A_2)c$.
- Alligation: $\frac{cheap}{dear}=\frac{dear-mix}{mix-cheap}$.
- Interest: $I=Prt,\ F=P(1+\frac rm)^{mt},\ i_{eff}=(1+\frac rm)^m-1$.
## Clock, motion, work
- Clock angle $\theta=|30H-5.5M|$. Hands overlap at $\frac{60H}{11}$ min.
- $d=vt$; average speed = total distance / total time. Current: $v\pm c$.
- Work: $\frac1T=\frac1{t_1}+\frac1{t_2}$ (subtract a drain).
- $\frac{M_1D_1H_1}{W_1}=\frac{M_2D_2H_2}{W_2}$.
## Trigonometry
- Complement $90^\circ-x$, supplement $180^\circ-x$, explement $360^\circ-x$.
- $\pi$ rad $=180^\circ=200$ grad $=3200$ mil. $s=r\theta$.
- $vers=1-\cos,\ covers=1-\sin,\ exsec=\sec-1$.
- $\sin^2+\cos^2=1,\ 1+\tan^2=\sec^2,\ 1+\cot^2=\csc^2$.
- $\sin(A\pm B)=\sin A\cos B\pm\cos A\sin B$.
- $\cos(A\pm B)=\cos A\cos B\mp\sin A\sin B$.
- $\tan(A\pm B)=\frac{\tan A\pm\tan B}{1\mp\tan A\tan B}$.
- $\sin2A=2\sin A\cos A,\ \cos2A=\cos^2A-\sin^2A$.
- Triangle: $\tan A+\tan B+\tan C=\tan A\tan B\tan C$.
## Oblique triangles and bearings
- Sine law: $\frac a{\sin A}=\frac b{\sin B}=2R$ (two angles and a side).
- Cosine law: $c^2=a^2+b^2-2ab\cos C$ (SAS or SSS).
- Two stations: $h=\frac d{\cot\alpha-\cot\beta}$.
- Bearings from N or S toward E or W. Add N and E parts, then $\sqrt{N^2+E^2}$.
- Great circle: $\cos\delta=\sin\phi_1\sin\phi_2+\cos\phi_1\cos\phi_2\cos\Delta\lambda$.
## Triangles, circles, quadrilaterals
- $A=\frac12bh=\frac12ab\sin C=\sqrt{s(s-a)(s-b)(s-c)}$.
- $K=rs=\frac{abc}{4R}$. Median: $m_c=\frac12\sqrt{2a^2+2b^2-c^2}$.
- Centroid divides a median $2:1$.
- Circle: $C=2\pi r,\ A=\pi r^2$, sector $\frac12r^2\theta$, segment $\frac12r^2(\theta-\sin\theta)$.
- Chords $ab=cd$; $PT^2=PA\cdot PB$; tangent $t=\sqrt{d^2-r^2}$.
- Cyclic: $A=\sqrt{(s-a)(s-b)(s-c)(s-d)}$; Ptolemy $ac+bd=pq$.
- Parallelogram: $d_1^2+d_2^2=2(a^2+b^2)$. Rhombus $\frac12d_1d_2$.
- Polygon: angle sum $(n-2)180^\circ$; diagonals $\frac{n(n-3)}2$.
## Solid geometry
- Prism or cylinder $V=Bh$; pyramid or cone $V=\frac13Bh$.
- Frustum $V=\frac h3(B_1+B_2+\sqrt{B_1B_2})$.
- Cone lateral $\pi rL$, $L=\sqrt{r^2+h^2}$.
- Sphere $V=\frac43\pi r^3,\ S=4\pi r^2$. Zone $2\pi rh$. Cap $\frac{\pi h^2}3(3R-h)$.
- Similar solids: length $k$, area $k^2$, volume $k^3$.
- Cube diagonal $a\sqrt3$.`,
2:String.raw`## Lines and distance
- Slope $m=\frac{\Delta y}{\Delta x}=\tan\theta$. Parallel $m_1=m_2$; perpendicular $m_1m_2=-1$.
- $y-y_1=m(x-x_1)$; intercept form $\frac xa+\frac yb=1$.
- Distance $\sqrt{\Delta x^2+\Delta y^2}$ (add $\Delta z^2$ in space).
- Midpoint = average. Division: $P=A+t(B-A)$, $t$ = part/total.
- Point to line: $d=\frac{|Ax_1+By_1+C|}{\sqrt{A^2+B^2}}$. Parallel lines: $\frac{|C_1-C_2|}{\sqrt{A^2+B^2}}$.
- Angle: $\tan\theta=\left|\frac{m_2-m_1}{1+m_1m_2}\right|$. Family: $L_1+kL_2=0$.
## Areas and locus
- Shoelace: $A=\frac12\left|\sum(x_iy_{i+1}-x_{i+1}y_i)\right|$. Zero area means collinear.
- Locus: let $P=(x,y)$, write the condition, simplify.
- $PA=PB$: perpendicular bisector. $PA/PB=k\ne1$: circle.
## Circles
- $(x-h)^2+(y-k)^2=r^2$.
- $x^2+y^2+Dx+Ey+F=0$: centre $(-\frac D2,-\frac E2)$, $r=\frac12\sqrt{D^2+E^2-4F}$.
- Tangent at a point (origin centre): $x_1x+y_1y=r^2$.
- Common chord: $S_1-S_2=0$. Tangent to both axes: $r=|h|=|k|$.
## Parabola
- $(x-h)^2=4a(y-k)$: focus $(h,k+a)$, directrix $y=k-a$.
- $(y-k)^2=4a(x-h)$: focus $(h+a,k)$, directrix $x=h-a$.
- Latus rectum $|4a|$. Vertex of $y=ax^2+bx+c$: $x=-\frac b{2a}$.
- Arch or cable: $x^2=kd$, find $k$ from one point.
## Ellipse and hyperbola
- Ellipse: $c^2=a^2-b^2$, $PF_1+PF_2=2a$.
- Hyperbola: $c^2=a^2+b^2$, $|PF_1-PF_2|=2a$.
- $e=c/a$, latus rectum $\frac{2b^2}a$, directrices $x=\pm\frac{a^2}c$ (centre at origin).
- Nearest $a-c$, farthest $a+c$.
- Ellipse area $\pi ab$; perimeter $\approx2\pi\sqrt{\frac{a^2+b^2}2}$.
- Asymptotes: $y-k=\pm\frac ba(x-h)$.
## General conics, polar, space
- $B^2-4AC<0$ ellipse, $=0$ parabola, $>0$ hyperbola.
- $e<1$ ellipse, $e=1$ parabola, $e>1$ hyperbola.
- Polar conic: $r=\frac{ep}{1\pm e\cos\theta}$ (make the constant 1 first).
- $x=r\cos\theta,\ y=r\sin\theta,\ r^2=x^2+y^2$.
- Polar distance $d^2=r_1^2+r_2^2-2r_1r_2\cos(\theta_2-\theta_1)$.
- Polar triangle $A=\frac12r_1r_2\sin(\theta_2-\theta_1)$.
- $\cos^2\alpha+\cos^2\beta+\cos^2\gamma=1$.
- Point to plane: $\frac{|Ax_1+By_1+Cz_1+D|}{\sqrt{A^2+B^2+C^2}}$.
- Complex loci: $|z-a|=r$ circle; $|z-a|=|z-b|$ bisector.`,
3:String.raw`## Limits
- Substitute first. If $\frac00$: factor or use the conjugate. $x\to\infty$: divide by the highest power. Else L'Hopital.
- $\frac{\sin x}x\to1,\ \frac{1-\cos x}{x^2}\to\frac12,\ (1+\frac1n)^n\to e$.
- Limit exists only if left = right.
## Derivative rules
- $(x^n)'=nx^{n-1}$, $(uv)'=u'v+uv'$, $(\frac uv)'=\frac{u'v-uv'}{v^2}$, chain $\frac{dy}{du}\frac{du}{dx}$.
- $(\sin u)'=\cos u\,u'$, $(\cos u)'=-\sin u\,u'$, $(\tan u)'=\sec^2u\,u'$.
- $(\cot u)'=-\csc^2u\,u'$, $(\sec u)'=\sec u\tan u\,u'$, $(\csc u)'=-\csc u\cot u\,u'$.
- $(e^u)'=e^uu'$, $(a^u)'=a^u\ln a\,u'$, $(\ln u)'=\frac{u'}u$, $(\log_au)'=\frac{u'}{u\ln a}$.
- $(\sin^{-1}u)'=\frac{u'}{\sqrt{1-u^2}}$, $(\tan^{-1}u)'=\frac{u'}{1+u^2}$, $(\sec^{-1}u)'=\frac{u'}{|u|\sqrt{u^2-1}}$.
- Implicit: $y'=-\frac{F_x}{F_y}$. Parametric: $y'=\frac{dy/dt}{dx/dt}$, $y''=\frac{d(y')/dt}{dx/dt}$.
- Partial: hold other variables constant.
## Tangents and motion
- Tangent $y-y_1=m(x-x_1)$ with $m=f'(x_1)$; normal slope $-\frac1m$.
- $v=\frac{ds}{dt},\ a=\frac{dv}{dt}=v\frac{dv}{ds}$. Speed $\sqrt{\dot x^2+\dot y^2}$.
## Maxima and minima
- $f'=0$. $f''>0$ min, $f''<0$ max. Inflection: $f''$ changes sign.
- Closed interval: compare ends and critical points.
- Fence 3 sides: $x=P/4$. Closed can: $h=2r$. Cone with fixed lateral area: $h=\sqrt2r$.
- Right triangle, fixed hypotenuse: $a=b=c/\sqrt2$.
- Max $xy^2$, $x+y=K$: $x=\frac K3,\ y=\frac{2K}3$.
- Norman window: $r=\frac P{4+\pi}$. Ladder over wall: $L=(h^{2/3}+a^{2/3})^{3/2}$.
- Least time: $\frac{\sin\theta_1}{v_1}=\frac{\sin\theta_2}{v_2}$. Profit = revenue minus cost.
## Related rates, errors, curvature, series
- Write the relation, differentiate in $t$, then substitute.
- $dy=f'(x)dx$; percent error $\frac{dy}y\times100$.
- $\kappa=\frac{|y''|}{(1+y'^2)^{3/2}},\ R=1/\kappa$.
- Taylor: $f(x)=\sum\frac{f^{(n)}(a)}{n!}(x-a)^n$.
- $e^x=\sum\frac{x^n}{n!},\ \sin x=x-\frac{x^3}{6}+\dots,\ \cos x=1-\frac{x^2}2+\dots$
## Continuity and linearization
- Continuous: left = right = $f(a)$. Corner, cusp, vertical tangent: not differentiable.
- $L(x)=f(a)+f'(a)(x-a)$.
- Equilibrium of $y'=f(y)$: $f(y^*)=0$. $f'<0$ stable, $f'>0$ unstable, $0$ no info.`,
4:String.raw`## Basic integrals
- $\int x^n=\frac{x^{n+1}}{n+1}$, $\int\frac{dx}x=\ln|x|$, $\int a^x=\frac{a^x}{\ln a}$.
- $\int\sin=-\cos,\ \int\cos=\sin,\ \int\tan=-\ln|\cos|,\ \int\cot=\ln|\sin|$.
- $\int\frac{dx}{\sqrt{a^2-x^2}}=\sin^{-1}\frac xa$, $\int\frac{dx}{a^2+x^2}=\frac1a\tan^{-1}\frac xa$.
- Parts: $\int u\,dv=uv-\int v\,du$ (LIATE).
- $\sin^2x=\frac{1-\cos2x}2,\ \cos^2x=\frac{1+\cos2x}2$.
- Substitution: change the limits too.
- Even on $[-a,a]$: double. Odd: zero.
- Wallis ($0$ to $\pi/2$): $\int\sin^m\cos^n=\frac{(m-1)!!(n-1)!!}{(m+n)!!}$, times $\frac\pi2$ only if both even.
## Double integrals and motion
- Inside first. Outer limits constant. Sketch before reversing order.
- $v=\int a\,dt,\ s=\int v\,dt$. Total distance $\int|v|dt$.
- Constant $a$: $v=v_0+at,\ s=v_0t+\frac12at^2,\ v^2=v_0^2+2as$.
- Simpson: $\frac h3[y_0+4y_1+2y_2+\dots+y_n]$ ($n$ even).
## Plane areas
- Find limits where curves meet. $A=\int(y_{top}-y_{bot})dx$ or $\int(x_R-x_L)dy$.
- Split where the curve crosses the axis.
- Polar $A=\frac12\int r^2d\theta$. Parametric $\int y\,\frac{dx}{dt}dt$.
- Parabolic segment $\frac23bh$; quick form $\frac{|a|(\Delta x)^3}6$.
- Cardioid $\frac{3\pi a^2}2$; $r^2=a^2\cos2\theta$: $a^2$; rose $\frac{\pi a^2}4$ ($n$ odd), $\frac{\pi a^2}2$ ($n$ even).
- Ellipse $\pi ab$; astroid $\frac{3\pi a^2}8$; cycloid arch $3\pi a^2$.
## Arc length, centroid, average
- $L=\int\sqrt{1+y'^2}dx=\int\sqrt{\dot x^2+\dot y^2}dt=\int\sqrt{r^2+r'^2}d\theta$.
- Lengths: astroid $6a$, cardioid $8a$, cycloid arch $8a$.
- $\bar x=\frac1A\int x\,dA,\ \bar y=\frac1A\int\frac12(y_t^2-y_b^2)dx$.
- Centroids: triangle $\frac h3$, semicircle $\frac{4r}{3\pi}$, semicircular arc $\frac{2r}\pi$, sector $\frac{2r\sin\alpha}{3\alpha}$.
- $f_{ave}=\frac1{b-a}\int_a^bf\,dx$; RMS $=\sqrt{\frac1{b-a}\int f^2dx}$.`,
5:String.raw`## Volumes of revolution
- Disk $V=\pi\int R^2$; washer $\pi\int(R^2-r^2)$ (slices perpendicular to axis).
- Shell $V=2\pi\int(radius)(height)$ (parallel to axis).
- Other axis $y=k$: radius is the distance $|k-y|$.
- Pappus: $V=2\pi\bar dA$, $S=2\pi\bar dL$.
- Known cross-section: $V=\int A(x)dx$.
- Torus $2\pi^2Rr^2$; ellipsoid $\frac43\pi abc$.
## Surface area and fluid force
- $S=2\pi\int y\,ds$ (about x), $2\pi\int x\,ds$ (about y), $ds=\sqrt{1+y'^2}dx$.
- $F=w\bar hA$; depth from the free surface.
- Water: $62.4$ lb/ft³ or $9.81$ kN/m³.
## Work
- $W=\int F\,dx$. Spring $F=kx$, $W=\frac12kx^2$ (stretch from natural length).
- Cable: $W=\int_0^Lw(L-y)dy$; whole cable $\frac12wL^2$.
- Pumping: $W=\rho g\int A(y)\,(lift)\,dy$. Lift to the outlet.
## Moment of inertia
- $I_x=\int y^2dA,\ I_y=\int x^2dA,\ J=I_x+I_y,\ k=\sqrt{I/A}$.
- Parallel axis $I=I_c+Ad^2$.
- Circle $\frac{\pi r^4}4$, $J=\frac{\pi r^4}2$; semicircle about base $\frac{\pi r^4}8$; ellipse $\frac{\pi ab^3}4$; rectangle about base $\frac{bh^3}3$.`,
6:String.raw`## Basics
- Order = highest derivative; degree = its power (clear roots first).
- Order $n$ has $n$ constants. Use initial values to find them.
- $f$ continuous: solution exists. $f_y$ also continuous: unique.
- Lipschitz: $|f(x_1)-f(x_2)|\le L|x_1-x_2|$.
- Euler: $y_{n+1}=y_n+hf(x_n,y_n)$.
- Wronskian $W=y_1y_2'-y_2y_1'$. $W\ne0$: independent.
## First order: pick the type
- Separable: all $x$ on one side, all $y$ on the other.
- Homogeneous (same degree): $y=vx,\ dy=v\,dx+x\,dv$.
- Exact if $M_y=N_x$: $F=\int M\,dx+g(y)$.
- Linear $y'+Py=Q$: $\mu=e^{\int P}$, $\mu y=\int\mu Q+C$.
- Bernoulli $y'+Py=Qy^n$: $z=y^{1-n}$.
## Families and trajectories
- Differentiate once per constant, then eliminate constants.
- Orthogonal: replace $y'$ with $-1/y'$.
- Pairs: $y=cx\leftrightarrow x^2+y^2=k$; $xy=c\leftrightarrow x^2-y^2=k$; $y^2=cx\leftrightarrow 2x^2+y^2=k$.
## Rate problems
- Growth/decay $Q=Q_0e^{kt}$. Half-life $Q_0(\frac12)^{t/T}$.
- Interest $A=Pe^{rt}$; doubling $t=\frac{\ln2}r$.
- Cooling $T=T_s+(T_0-T_s)e^{kt}$.
- Mixing $\frac{dx}{dt}=r_{in}c_{in}-r_{out}\frac xV$, $V=V_0+(r_{in}-r_{out})t$.
- Falling with drag $m\dot v=mg-cv$: $v_L=\frac{mg}c$, from rest $v=v_L(1-e^{-gt/v_L})$.
## Higher order
- Auxiliary $am^2+bm+c=0$.
- Distinct: $C_1e^{m_1x}+C_2e^{m_2x}$. Repeated: $(C_1+C_2x)e^{mx}$.
- $a\pm bi$: $e^{ax}(C_1\cos bx+C_2\sin bx)$.
- $y=y_c+y_p$. If the trial is already in $y_c$, multiply by $x$.
- Resonance $y''+b^2y=k\sin bx$: $y_p=-\frac k{2b}x\cos bx$; for $k\cos bx$: $\frac k{2b}x\sin bx$.
- Euler-Cauchy $x^2y''+axy'+by=0$: $m^2+(a-1)m+b=0$ (repeated adds $\ln x$).`,
7:String.raw`## Variable-coefficient ODEs
- Legendre $(1-x^2)y''-2xy'+n(n+1)y=0$.
- Bessel $x^2y''+xy'+(x^2-\nu^2)y=0$.
- Hypergeometric $(t^2+At+B)\ddot y+(Ct+D)\dot y+Ky=0$.
- Power series: $y=\sum a_mx^m$, substitute, match powers.
## Series tests (start with divergence)
- $\lim a_n\ne0$: diverges. If $0$: no conclusion.
- Geometric $\sum cr^n$: converges if $|r|<1$; sum = first term $/(1-r)$.
- p-series $\sum\frac1{n^p}$: converges if $p>1$.
- Ratio (factorials) $L=\lim|\frac{a_{n+1}}{a_n}|$; root (nth powers) $L=\lim\sqrt[n]{|a_n|}$. $L<1$ converges, $>1$ diverges, $=1$ unknown.
- Limit comparison: $\lim a_n/b_n$ finite positive: same behaviour.
- Smaller than convergent: converges. Bigger than divergent: diverges.
- Integral test: $f$ positive, decreasing.
- Alternating: terms decrease to $0$: converges.
- Radius: $R=1/\lim|a_{m+1}/a_m|$; check endpoints.
## Gamma
- $\Gamma(x+1)=x\Gamma(x)$, $\Gamma(n)=(n-1)!$, $\Gamma(\frac12)=\sqrt\pi$.
## Laplace
- $1\to\frac1s$, $t^n\to\frac{n!}{s^{n+1}}$, $e^{at}\to\frac1{s-a}$.
- $\cos at\to\frac s{s^2+a^2}$, $\sin at\to\frac a{s^2+a^2}$.
- $\cosh at\to\frac s{s^2-a^2}$, $\sinh at\to\frac a{s^2-a^2}$.
- Shift $e^{at}f\to F(s-a)$.
- $f'\to sF-f(0)$, $f''\to s^2F-sf(0)-f'(0)$, $\int f\to F/s$.
- ODE: transform, solve $Y(s)$, partial fractions, invert.
## Transfer function
- $H=Y/X$ with zero initial values. Poles = denominator roots.
- All $Re<0$ stable; single poles on the axis marginal; right half or repeated on axis unstable.
## Complex numbers
- $r=\sqrt{a^2+b^2}$, $\theta=\tan^{-1}\frac ba$ (check quadrant).
- Multiply: multiply $r$, add angles. Divide: divide, subtract.
- $(r\angle\theta)^n=r^n\angle n\theta$. Powers of $i$ repeat every 4.
- Roots: $\sqrt[n]r\angle\frac{\theta+360^\circ k}n$, $k=0..n-1$.
- $\ln(a+jb)=\ln r+j\theta$; $\log=\log r+0.434j\theta$.
- $\sin(x+jy)=\sin x\cosh y+j\cos x\sinh y$.
- $\cos(x+jy)=\cos x\cosh y-j\sin x\sinh y$.
- $\sinh(x+jy)=\sinh x\cos y+j\cosh x\sin y$.
- $\cosh(x+jy)=\cosh x\cos y+j\sinh x\sin y$.
- $\sin^{-1}z=-j\ln(jz\pm\sqrt{1-z^2})$, $\cos^{-1}z=-j\ln(z\pm\sqrt{z^2-1})$.
- $\tan^{-1}z=-\frac j2\ln\frac{1+jz}{1-jz}$, $\tanh^{-1}z=\frac12\ln\frac{1+z}{1-z}$.
- $\sinh^{-1}z=\ln(z\pm\sqrt{z^2+1})$, $\cosh^{-1}z=\ln(z\pm\sqrt{z^2-1})$.
- Euler $e^{j\theta}=\cos\theta+j\sin\theta$.
## Cauchy-Riemann
- $u_x=v_y,\ u_y=-v_x$. Polar $ru_r=v_\theta,\ u_\theta=-rv_r$.
- Then $u,v$ are harmonic: $\nabla^2=0$.`,
8:String.raw`## Matrix operations and determinants
- Add or subtract: same size, entry by entry.
- $(m\times n)(n\times p)=(m\times p)$, row times column; $AB\ne BA$ in general.
- $2\times2$: $\det=ad-bc$. Larger: expand by cofactors, signs $+-+$.
## Cofactor, adjoint, inverse
- $C_{ij}=(-1)^{i+j}M_{ij}$. $adj A$ = transpose of cofactors.
- $2\times2$ adjoint: swap diagonal, change signs of the others.
- $A^{-1}=\frac{adj A}{|A|}$, needs $|A|\ne0$. $(AB)^T=B^TA^T$.
## Augmented, dominant, Kron, special
- Augmented $[A:b]$.
- Diagonally dominant: $|a_{ii}|>\sum_{j\ne i}|a_{ij}|$ every row.
- Kron: $a_{xy}'=a_{xy}-\frac{a_{xn}a_{ny}}{a_{nn}}$.
- Symmetric $A^T=A$; skew $A^T=-A$ (zero diagonal).
- Upper triangular: zeros below. Identity: $AI=A$.
- Rank = non-zero rows after row reduction.
## Vectors
- $|A|=\sqrt{A_x^2+A_y^2+A_z^2}$; unit $=A/|A|$; resultant: add components.
- Dot: $A\cdot B=|A||B|\cos\theta$; zero means perpendicular.
- Projection $\frac{A\cdot B}{|B|}$; vector form $\frac{A\cdot B}{|B|^2}B$.
- Cross: $|A\times B|=|A||B|\sin\theta$ = parallelogram area; $A\times B=-B\times A$.
- Triple $A\cdot(B\times C)$ = box volume (3x3 determinant).
## Vector calculus
- Gradient $\nabla f$ (vector); divergence $\nabla\cdot F$ (number); curl $\nabla\times F$ (vector).
- $\nabla\times\nabla f=0$, $\nabla\cdot(\nabla\times F)=0$.
- Gauss: $\oint F\cdot n\,dS=\int\nabla\cdot F\,dV$.
## Kronecker delta
- $\delta_{ij}=1$ if $i=j$, else $0$. $\delta_{ij}a_j=a_i$, $\delta_{ii}=n$.
## Fourier series
- $f=a_0+\sum(a_n\cos n\omega_0t+b_n\sin n\omega_0t)$, $\omega_0=\frac{2\pi}T$.
- $a_0=\frac1T\int f$, $a_n=\frac2T\int f\cos n\omega_0t$, $b_n=\frac2T\int f\sin n\omega_0t$.
- Even: no sine. Odd: sine only. Half-wave: odd harmonics only.`,
9:String.raw`## Counting
- "And" multiply, "or" add.
- Order matters: $nPr=\frac{n!}{(n-r)!}$. Order does not: $nCr=\frac{n!}{r!(n-r)!}$.
- Alike: $\frac{n!}{n_1!n_2!}$. Circle $(n-1)!$. Necklace $\frac{(n-1)!}2$.
- One or more from $n$: $2^n-1$; two or more: $2^n-1-n$.
## Binomial expansion
- $T_{r+1}=nCr\,a^{n-r}b^r$; $n+1$ terms.
- Sum of coefficients: set variables to 1.
## Probability
- $P=\frac{favorable}{total}$, $P(not)=1-P$.
- $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.
- Independent: $P(A\cap B)=P(A)P(B)$.
- "At least one" $=1-P(none)$.
- Binomial $P(x)=nCx\,p^xq^{n-x}$, $\mu=np$, $\sigma=\sqrt{npq}$.
- $P(A|B)=\frac{P(A\cap B)}{P(B)}$. Bayes: wanted branch / all branches.
- Odds in favor $P:(1-P)$; odds $a$ to $b$: $P=\frac a{a+b}$.
## Sets
- $n(A\cup B)=n(A)+n(B)-n(A\cap B)$.
- Three sets: add singles, subtract pairs, add all three.
## Statistics
- Population: parameter ($\mu,\sigma$). Sample: statistic ($\bar x,s$).
- Scales: nominal, ordinal, interval, ratio.
- Random: simple, systematic ($k=N/n$), stratified, cluster. Non-random: convenience, judgment, quota.
- Histogram: continuous; bar: categories; Pareto: ranked causes; scatter: two variables.
- Class width $\frac{max-min}k$, $k=1+3.3\log n$. Pie angle = share $\times360^\circ$.
## Center, spread, position
- $\bar x=\frac{\sum x}n$. Median resists outliers.
- $\sigma^2=\frac{\sum(x-\mu)^2}N$, $s^2=\frac{\sum(x-\bar x)^2}{n-1}$, $CV=\frac s{\bar x}100$.
- Position of $P_x$: $\frac{x(n+1)}{100}$. $IQR=Q_3-Q_1$.
## Expectation and shape
- $E=\sum xP(x)$ (losses negative). Binomial $E=np$.
- Right skew: mean > median > mode. Left skew: reverse.
- Pearson $\frac{3(\bar x-median)}s$. Excess kurtosis $=K-3$.`
};
