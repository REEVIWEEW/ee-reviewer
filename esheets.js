window.ESHEETS={
1:String.raw`## Simple interest
- Interest: $I=Pin$. Interest on the original amount only.
- Amount: $F=P+I=P(1+in)$. Present worth: $P=\frac F{1+in}$.
- Time in years: always convert days or months to years first.
- Ordinary (banker's): $n=\frac{days}{360}=\frac{months}{12}=\frac{weeks}{52}$.
- Exact: $n=\frac{days}{365}$, or $\frac{days}{366}$ in a leap year (divisible by 4).
- Counting days: count the start month's remaining days, then whole months, then the last date.
## Compound interest
- Amount: $F=P(1+i)^n$. Present worth: $P=\frac F{(1+i)^n}$.
- Rate per period: $i=\frac Rm$. Periods: $n=mN$.
- Periods per year $m$: annual 1, semi-annual 2, quarterly 4, bi-monthly 6, monthly 12, semi-monthly 24, daily 360.
- Whole form: $F=P\left(1+\frac Rm\right)^{mN}$.
- Time to double: $(1+i)^n=2$, so $n=\frac{\ln2}{\ln(1+i)}$.
- Changing rate: multiply the factor of each stretch, for example $P(1.07)^3(1.025)^{24}$.
## Effective rate and continuous compounding
- Effective rate: $ER=\left(1+\frac Rm\right)^m-1$.
- Equivalent rates: $\left(1+\frac{R_1}{m_1}\right)^{m_1}=\left(1+\frac{R_2}{m_2}\right)^{m_2}$.
- Continuous: $F=Pe^{RN}$, $P=Fe^{-RN}$.
- Continuous effective: $ER=e^R-1$, and $R=\ln(1+ER)$.
- Compare two offers: convert both to effective rates, then choose the larger.
## Annuities
- Ordinary annuity (payments at the end): $P=A\,\frac{1-(1+i)^{-n}}i$.
- Future value: $F=A\,\frac{(1+i)^n-1}i$.
- Annuity due (payments at the start): multiply the ordinary result by $(1+i)$.
- Deferred by $k$ periods: $P=A\,\frac{1-(1+i)^{-n}}i\,(1+i)^{-k}$.
- Perpetuity: $P=\frac Ai$.
- Sinking fund: $A=F\,\frac i{(1+i)^n-1}$.
- Amortization: $A=P\,\frac i{1-(1+i)^{-n}}$.
- Rule: $i$ must be the effective rate per payment period.
## Depreciation: straight line and sinking fund
- Straight line: $d=\frac{C_0-C_n}n$.
- After $m$ years: $D_m=md$, $C_m=C_0-D_m$.
- Sinking fund method: $d=(C_0-C_n)\frac i{(1+i)^n-1}$.
- Accumulated: $D_m=d\,\frac{(1+i)^m-1}i$.
- Book value: $C_m=C_0-D_m$. Salvage value is $C_n$.
- Calculator: two known (year, book value) points give a straight line.
## Depreciation: SYD and declining balance
- Sum of years: $SYD=1+2+\dots+n=\frac{n(n+1)}2$.
- Year $k$: $d_k=(C_0-C_n)\frac{n-k+1}{SYD}$.
- Declining balance: $C_m=C_0(1-k)^m$.
- Rate: $k=1-\left(\frac{C_n}{C_0}\right)^{1/n}$.
- Charge in year $m$: $d_m=C_0k(1-k)^{m-1}$.
- Double declining balance: $k=\frac2n$.
## Inflation
- Future price: $F=P(1+f)^n$.
- Combined rate: $i_c=i+f+if$.
- Real rate: $i=\frac{i_c-f}{1+f}$.
- Money keeps its power only if the interest rate beats inflation.
## Annual cost, capitalized cost, benefit-cost ratio
- Annual cost: $AC=d+C_0r+OM$ (depreciation, interest, operation and maintenance).
- Capitalized cost: $CC=C_0+\frac{OM}i$.
- With renewal $R$ every $n$ years: add $\frac R{(1+i)^n-1}$.
- Benefit-cost ratio: $BCR=\frac{benefit}{cost}$. Accept the project if $BCR>1$.
## Bonds
- Bond interest each period: $D=F\times(bond\ rate)$, with $F$ the face value.
- Price now: $P=D\,\frac{1-(1+i)^{-n}}i+C(1+i)^{-n}$, $C$ = redemption value.
- Yield rate $i$ is the buyer's required rate, not the printed bond rate.
- Price above face: yield below bond rate.
## Break-even analysis
- Revenue equals cost: $sx=F_c+vx$.
- Break-even quantity: $x=\frac{F_c}{s-v}$.
- $F_c$ fixed cost, $s$ price per unit, $v$ variable cost per unit.
- Profit per unit above break-even: $s-v$.
## Key terms
- Interest: money paid for the use of borrowed capital.
- Interest rate: interest per unit time divided by principal.
- Discount: difference between present worth and a later worth.
- Annuity: a series of equal payments at equal intervals.
- Perpetuity: an annuity that never ends.
- Depreciation: loss of value from use and passing of time.
- Salvage value: what the asset is worth at the end of its life.
- Book value: original cost minus accumulated depreciation.
- Sinking fund: money set aside regularly to repay a future cost.
- Nominal rate: the stated yearly rate before compounding.`,
2:String.raw`## Components of a force and inclined planes
- Components: $F_x=F\cos\theta$, $F_y=F\sin\theta$.
- Weight: $W=mg$, with $g=9.81\ m/s^2$.
- On an incline of angle $\theta$: along the slope $W\sin\theta$.
- On an incline: perpendicular to the slope $W\cos\theta$.
- Pull $P$ at angle $\theta$ above horizontal: vertical part $P\sin\theta$ lightens the load.
- Draw the axes first. Tilt them along the slope.
## Resultant of concurrent forces
- Sum the parts: $R_x=\sum F_x$, $R_y=\sum F_y$.
- Magnitude: $R=\sqrt{R_x^2+R_y^2}$. Direction: $\tan\theta=\frac{R_y}{R_x}$.
- Two forces, angle $\alpha$ between them: $R^2=F_1^2+F_2^2+2F_1F_2\cos\alpha$.
- Perpendicular forces: $R=\sqrt{F_1^2+F_2^2}$.
- Sine law gives the direction of $R$.
- In space: add the $x$, $y$, $z$ parts, then $R=\sqrt{R_x^2+R_y^2+R_z^2}$.
- Calculator: use polar to rectangular conversion (Mode 2 complex).
## Equilibrium of concurrent forces
- Conditions: $\sum F_x=0$, $\sum F_y=0$.
- Lami's theorem (three forces): $\frac{F_1}{\sin\alpha}=\frac{F_2}{\sin\beta}=\frac{F_3}{\sin\gamma}$.
- Each angle is the one opposite its force.
- Equilibrant: same size as $R$, opposite direction.
- Load $W$ at the middle of a sagging rope: $2T\sin\theta=W$.
## Beams, reactions and moments
- Statics: $\sum F_x=0$, $\sum F_y=0$, $\sum M=0$.
- Uniform load: $W=wL$ acting at the middle.
- Triangular load: $W=\frac{wL}2$ acting $\frac L3$ from the tall end.
- Take moments about one support to remove an unknown.
- Balance point: moments of the weights about it are equal.
## Friction on planes
- Friction: $f=\mu N$. Angle of friction: $\phi=\tan^{-1}\mu$.
- Angle of repose: $\tan\theta=\mu$.
- Level floor, horizontal push: $P=\mu W$.
- Pull up an incline, force parallel: $P=W\sin\theta+\mu W\cos\theta$.
- Pull at an angle: $N=W-P\sin\theta$ on level ground.
- Always find $N$ first, then $f$.
## Belt friction and rolling friction
- Tight and slack sides: $T_2=T_1e^{\mu\alpha}$.
- $\alpha$ is the contact angle in radians. Turns: $\alpha=2\pi n$.
- Degrees to radians: multiply by $\frac\pi{180}$.
- Power carried: $(T_2-T_1)v$.
- Rolling resistance: $F=\frac{aW}r$, with $a$ the coefficient of rolling resistance and $r$ the wheel radius.
## Catenary cables
- Shape: $y=c\cosh\frac xc$. Length from the low point: $s=c\sinh\frac xc$.
- Relation: $y^2=s^2+c^2$.
- Sag: $y=d+c$, so $d=y-c$.
- Tension: $T=wy$. Horizontal pull: $H=wc$.
- $w$ is the weight per unit length. Total length $=2s$ for equal supports.
## Parabolic cables
- Level supports: $H=\frac{wL^2}{8d}$.
- Tension at a support: $T=\sqrt{H^2+(wx)^2}$.
- Length: $S\approx L+\frac{8d^2}{3L}$.
- Uneven supports: take each side from the low point separately.
- Load is spread along the horizontal, not along the cable.
## Key terms
- Force: a push or pull. It has size, direction and a point of application.
- Moment: force times perpendicular distance.
- Couple: two equal, opposite, parallel forces.
- Concurrent forces: lines of action meet at one point.
- Coplanar forces: all in one plane.
- Friction: resistance to sliding between surfaces.
- Angle of repose: steepest slope where an object stays put.
- Equilibrium: no net force and no net moment.`,
3:String.raw`## Rectilinear motion
- Constant acceleration: $v=v_0+at$.
- $S=v_0t+\frac12at^2$.
- $v^2=v_0^2+2aS$.
- Constant velocity: $S=vt$. Average speed $=\frac{total\ distance}{total\ time}$.
- Calculus form: $v=\frac{ds}{dt}$, $a=\frac{dv}{dt}=v\frac{dv}{ds}$.
- Slow down: $a$ is negative. Check the sign of each value.
## Free falling body
- $g=9.81\ m/s^2$ (SI), $981\ cm/s^2$ (CGS), $32.2\ ft/s^2$ (FPS).
- $v=v_0+gt$, $h=v_0t+\frac12gt^2$, $v^2=v_0^2+2gh$.
- Thrown up: $a=-g$. Top speed is zero.
- Maximum height: $H=\frac{v_0^2}{2g}$. Time to top: $\frac{v_0}g$.
- Total flight back to the start: $T=\frac{2v_0}g$.
- Dropped from rest: $v_0=0$, $h=\frac12gt^2$.
## Projectile motion
- Horizontal: $v_x=v_0\cos\theta$, $d=v_0\cos\theta\,t$.
- Vertical: $v_y=v_0\sin\theta-gt$, $h=v_0\sin\theta\,t-\frac12gt^2$.
- Path: $y=x\tan\theta-\frac{gx^2}{2v_0^2\cos^2\theta}$.
- Time of flight (level ground): $T=\frac{2v_0\sin\theta}g$.
- Height: $H=\frac{v_0^2\sin^2\theta}{2g}$. Range: $R=\frac{v_0^2\sin2\theta}g$.
- Maximum range at $\theta=45^\circ$: $R_{max}=\frac{v_0^2}g$.
- Horizontal speed never changes.
## Rotational motion
- Constant speed: $\theta=\omega t$.
- $\omega=\omega_0+\alpha t$, $\theta=\omega_0t+\frac12\alpha t^2$, $\omega^2=\omega_0^2+2\alpha\theta$.
- Link to the rim: $s=r\theta$, $v=r\omega$, $a_t=r\alpha$.
- $\omega=\frac{2\pi N}{60}$ with $N$ in rpm. One turn $=2\pi$ rad.
## Newton's second law and D'Alembert's principle
- $F_{net}=ma$. With friction: $F_{net}=P-f$, $f=\mu N$.
- D'Alembert: $F-ma=0$, treat $ma$ as an inertial force and use statics.
- Weight $W=mg$, so $m=\frac Wg$. FPS: $g=32.2$.
- Elevator going up: $N=m(g+a)$. Going down: $N=m(g-a)$.
- Incline: $a=g(\sin\theta-\mu\cos\theta)$ sliding down.
## Centripetal force and circular motion
- $a_c=\frac{v^2}r=\omega^2r$. Force: $F_c=\frac{mv^2}r$.
- Total acceleration: $a=\sqrt{a_c^2+a_t^2}$.
- Vertical loop, bottom: $N=mg+\frac{mv^2}r$.
- Vertical loop, top: $N=\frac{mv^2}r-mg$. Minimum speed at top: $v=\sqrt{gr}$.
- Centripetal points to the centre. Centrifugal is the felt outward push.
## Banking on curves
- No friction: $\tan\theta=\frac{v^2}{gr}$.
- With friction, maximum speed: $v^2=gr\tan(\theta+\phi)$, $\tan\phi=\mu$.
- Flat curve: $v^2=\mu gr$.
- Grade: $\tan\theta=$ slope (rise over run).
## Impulse and momentum
- Momentum: $p=mv$. Impulse: $I=Ft=mv-mv_0$.
- Conservation: $m_1v_1+m_2v_2=m_1v_1'+m_2v_2'$.
- Restitution: $e=\frac{v_2'-v_1'}{v_1-v_2}$. $e=1$ elastic, $e=0$ perfectly inelastic.
- Stick together: $v'=\frac{m_1v_1+m_2v_2}{m_1+m_2}$.
- Use signs for direction.`,
4:String.raw`## Work
- $W=Fd$, or $W=Fd\cos\theta$ when the force is at angle $\theta$.
- Net force: $F_{net}=F-R$.
- Lifting at constant speed: $W=mgh$.
- Units: joule $=N\cdot m$ (SI), erg (CGS), $ft\cdot lb$ (English).
- Only the part of force along the motion does work.
## Energy: potential and kinetic
- $PE=mgh$, $\Delta PE=mg\Delta h$.
- $KE=\frac12mv^2$.
- Rolling: $KE=\frac12mv^2+\frac12I\omega^2$.
- Moment of inertia: ring $mr^2$, solid cylinder $\frac12mr^2$, solid sphere $\frac25mr^2$.
- Radius of gyration: $I=mk^2$.
## Power
- $P=\frac Wt=Fv$.
- $1\ hp=746\ W=550\ ft\cdot lb/s$.
- Efficiency: $eff=\frac{output}{input}$.
- Pump or hoist: $P=\frac{mgh}{t\cdot eff}$ for the input power.
## Conservation of energy and the work-energy principle
- $PE_1+KE_1=PE_2+KE_2$.
- Drop from rest: $v=\sqrt{2gh}$.
- Work-energy: $W_{net}=\Delta KE=\frac12mv^2-\frac12mv_0^2$.
- With friction: $mgh_1=mgh_2+\frac12mv^2+W_f$.
- Friction work is lost as heat: $W_f=mgh-\frac12mv^2$.
## Rotational motion: torque and moment of inertia
- Torque: $\tau=I\alpha$, $I=mk^2$.
- $\omega=\omega_0+\alpha t$, $\theta=\omega_0t+\frac12\alpha t^2$.
- Rotational energy: $KE_{rot}=\frac12I\omega^2$.
- Torque from a force: $\tau=Fr$.
## Newton's law of universal gravitation
- $F=\frac{Gm_1m_2}{r^2}$, $G=6.67\times10^{-11}\ N\cdot m^2/kg^2$.
- Orbit speed: $v=\sqrt{\frac{GM}r}$.
- Period: $T=2\pi\sqrt{\frac{r^3}{GM}}$.
- Surface gravity: $g=\frac{GM}{R^2}$.
- Distance is measured between centres.
## Simple harmonic motion: springs
- Hooke: $F=kx$. $\omega=\sqrt{\frac km}$, $T=2\pi\sqrt{\frac mk}$.
- $x=A\cos\omega t$, $v_{max}=A\omega$, $a_{max}=A\omega^2$.
- Acceleration: $a=-\omega^2x$.
- Energy: $E=\frac12kA^2=\frac12mv^2+\frac12kx^2$.
- Dropped on a spring: $mg(h+x)=\frac12kx^2$.
## Pendulums
- Simple: $T=2\pi\sqrt{\frac Lg}$.
- Physical: $T=2\pi\sqrt{\frac I{mgd}}$.
- Torsional: $T=2\pi\sqrt{\frac I\kappa}$.
- Find $g$: $g=\frac{4\pi^2L}{T^2}$.
- Same pendulum on the Moon: $T_{moon}=T_{earth}\sqrt{\frac{g_{earth}}{g_{moon}}}$.
## Key terms
- Work: force acting through a distance.
- Power: rate of doing work.
- Kinetic energy: energy of motion.
- Potential energy: energy of position.
- Conservative force: work depends only on start and end points.
- Period: time for one full cycle.
- Frequency: cycles per second, $f=\frac1T$.
- Amplitude: greatest displacement from equilibrium.`,
5:String.raw`## Waves and transverse waves
- Wave speed: $v=\lambda f$, $f=\frac1T$.
- String: $v=\sqrt{\frac F\mu}$, $\mu=\frac{mass}{length}$.
- Units: $F$ in N, $\mu$ in kg/m, $v$ in m/s.
- Transverse: motion is perpendicular to travel.
- Doubling tension raises speed by $\sqrt2$.
## Longitudinal waves
- In a fluid: $v=\sqrt{\frac B\rho}$ (bulk modulus over density).
- In a solid rod: $v=\sqrt{\frac E\rho}$ (Young's modulus over density).
- Longitudinal: motion is along the travel direction.
## Standing waves
- String or open pipe: $f_n=\frac{nv}{2L}$, $\lambda_n=\frac{2L}n$, $n=1,2,3,\dots$
- Closed pipe: $f_n=\frac{nv}{4L}$, $n=1,3,5,\dots$ (odd only).
- Fundamental is the first harmonic.
- Overtones: first overtone of an open pipe is $n=2$.
- Closed pipe overtones skip even harmonics: first overtone is $n=3$.
## Sound: speed, intensity and decibels
- Speed in air: $v=331+0.6T$ with $T$ in degrees Celsius.
- Intensity: $I=\frac P{4\pi r^2}$.
- Level: $\beta=10\log\frac I{I_0}$, $I_0=10^{-12}\ W/m^2$.
- Change: $\Delta\beta=10\log\frac{I_2}{I_1}$.
- Double the distance: intensity falls to $\frac14$, level drops about 6 dB.
## Doppler effect
- $f_L=f_S\,\frac{v\pm v_L}{v\mp v_S}$.
- Listener toward the source: $+v_L$. Away: $-v_L$.
- Source toward the listener: $-v_S$ in the bottom. Away: $+v_S$.
- Approaching gives a higher pitch; receding gives a lower pitch.
## Light: reflection, refraction and photons
- Index: $n=\frac cv$. Speed of light $c=3\times10^8\ m/s$.
- Snell's law: $n_1\sin\theta_1=n_2\sin\theta_2$.
- Critical angle: $\sin\theta_c=\frac{n_2}{n_1}$ (from denser to rarer).
- Apparent depth: $d'=\frac{d_{real}}n$.
- Photon energy: $E=hf=\frac{hc}\lambda$, $h=6.63\times10^{-34}\ J\cdot s$.
- Wave relation: $c=f\lambda$.
## Spherical mirrors and lenses
- Equation: $\frac1f=\frac1{d_o}+\frac1{d_i}$. Mirror: $f=\frac R2$.
- Magnification: $m=-\frac{d_i}{d_o}$.
- $d_i>0$: real and inverted. $d_i<0$: virtual and upright.
- Concave mirror and converging lens: $f>0$.
## Key terms
- Wavelength: distance between two matching points of a wave.
- Frequency: cycles per second, in hertz.
- Node: point of no motion in a standing wave.
- Antinode: point of greatest motion.
- Decibel: unit of sound level.
- Refraction: bending of light between media.
- Total internal reflection: all light reflects past the critical angle.
- Resonance: large response at a natural frequency.`,
6:String.raw`## Atomic concepts and formula mass
- Proton: $1.6726\times10^{-27}\ kg$. Neutron: $1.6749\times10^{-27}\ kg$.
- Electron: $9.1093\times10^{-31}\ kg$, charge $-1.602\times10^{-19}\ C$.
- Atomic number = protons. Mass number = protons + neutrons.
- Formula mass: add the atomic masses of every atom in the formula.
- Common masses (amu): Na 23, Al 27.
## Moles and Avogadro's number
- Moles: $n=\frac{mass}{molar\ mass}$.
- Particles: $N=nN_A$, $N_A=6.022\times10^{23}$.
- Gas at STP: $V=n(22.4\ L)$.
- Mass of one particle: $\frac{molar\ mass}{N_A}$.
## Empirical formula and percent composition
- Percent of an element: $\frac{mass\ of\ element}{formula\ mass}\times100$.
- Empirical formula: moles of each element $n=\frac{mass}{atomic\ mass}$.
- Divide all moles by the smallest.
- If a ratio ends in .5, multiply all by 2.
- Molecular formula = empirical formula times $\frac{molar\ mass}{empirical\ mass}$.
## Balancing, molarity, molality and pH
- Balance each element with whole-number coefficients.
- Molarity: $M=\frac{mol\ solute}{L\ solution}$.
- Molality: $m=\frac{mol\ solute}{kg\ solvent}$.
- Dilution: $M_1V_1=M_2V_2$.
- $pH=-\log[H^+]$, $pH+pOH=14$.
## Mole fraction, gas laws and chemistry terms
- Mole fraction: $X_i=\frac{n_i}{n_{total}}$.
- Ideal gas: $PV=nRT$, $T$ in kelvin.
- Combined: $\frac{P_1V_1}{T_1}=\frac{P_2V_2}{T_2}$.
- Gas density: $M=\frac{\rho RT}P$.
## Number systems
- Octal digit = 3 bits: 0=000, 1=001, 2=010, 3=011, 4=100, 5=101, 6=110, 7=111.
- Hex digit = 4 bits: A=1010, B=1011, C=1100, D=1101, E=1110, F=1111.
- To decimal: multiply each digit by its base power.
- Decimal to base $b$: divide repeatedly, read remainders upward.
- Fractions: multiply the fraction by $b$, take the whole part each time.
## Computer memory and computer terms
- Bit: smallest unit of data. Byte: 8 bits.
- $1\ kB=2^{10}=1024$ bytes.
- $1\ MB=2^{20}=1\,048\,576$ bytes.
- $1\ GB=2^{30}=1\,073\,741\,824$ bytes.
- Transmission time: $t=\frac{bits}{bits\ per\ second}$.
- Do not forget: bytes times 8 gives bits.
## PEC calculations
- Circuits needed: $\frac{load\ in\ VA}{V\times I}$, rounded up.
- Cord-and-plug appliance: at most 80% of the circuit rating.
- With lighting or other appliances on it: at most 50%.
- Feeder: 125% of continuous load plus 100% of non-continuous load.
- Motor plus other load, conductor: $I=1.25I_{motor}+I_{other}$.
- Breaker for motor plus resistive load: $2.5I_{motor}+I_{other}$.
- Hermetic motor: disconnect $1.15I$, overload fuse $\le1.25I$, relay $\le1.40I$.
- Show windows: 200 VA per linear foot.`,
7:String.raw`## Simple stress: axial, shear and bearing
- Axial stress: $\sigma=\frac PA$.
- Shear stress: $\tau=\frac VA$.
- Pin in single shear: $A=\frac{\pi d^2}4$. Double shear: use twice that area.
- Punching a hole: shear area $A=\pi dt$.
- Bearing: $\sigma_b=\frac P{dt}$.
- Factor of safety: $FS=\frac{ultimate}{allowable}$.
## Thin-walled pressure vessels
- Cylinder, tangential (hoop): $\sigma_t=\frac{pD}{2t}$.
- Cylinder, longitudinal: $\sigma_L=\frac{pD}{4t}$.
- Sphere: $\sigma_s=\frac{pD}{4t}$.
- Hoop stress is twice the longitudinal stress.
- Seams: divide by the joint efficiency.
## Strain, Hooke's law and axial deformation
- Strain: $\epsilon=\frac\delta L$. Hooke: $\sigma=E\epsilon$.
- Deformation: $\delta=\frac{PL}{AE}$.
- Own weight: $\delta=\frac{WL}{2AE}$.
- Poisson's ratio: $\mu=\frac{lateral\ strain}{axial\ strain}$.
- Volume change: $\epsilon_V=\epsilon(1-2\mu)$.
## Thermal stress and deformation
- Free expansion: $\delta=\alpha L\Delta T$.
- Held between walls: $\sigma=E\alpha\Delta T$, $P=AE\alpha\Delta T$.
- Volume: $\Delta V=\beta V\Delta T$, $\beta=3\alpha$.
- If walls yield, subtract the gap: $\delta_{restrained}=\alpha L\Delta T-gap$.
## Torsion and flanged couplings
- Solid shaft: $\tau=\frac{16T}{\pi d^3}$. Hollow: $\tau=\frac{16TD}{\pi(D^4-d^4)}$.
- Power: $P=2\pi nT$ ($n$ in rev/s, $T$ in N·m, $P$ in W).
- Angle of twist: $\theta=\frac{TL}{JG}$, $J=\frac{\pi d^4}{32}$ for solid.
- Shear modulus: $G=\frac{E}{2(1+\mu)}$.
- Flanged coupling: $T=n\tau AR$.
## Beams
- Central load: $M_{max}=\frac{PL}4$ (simple beam).
- Uniform load: $M_{max}=\frac{wL^2}8$ (simple beam).
- Bending stress: $\sigma=\frac{Mc}I$. Rectangle: $\sigma=\frac{6M}{bh^2}$.
- Shear stress: rectangle $\tau_{max}=\frac{3V}{2A}$, circle $\tau_{max}=\frac{4V}{3A}$.
- Rectangle inertia: $I=\frac{bh^3}{12}$.
## Key terms
- Stress: internal force per unit area.
- Strain: deformation per unit length.
- Modulus of elasticity: stress over strain in the elastic range.
- Elastic limit: largest stress with full recovery.
- Yield point: stress where large strain begins at near-constant stress.
- Ductile: stretches much before breaking.
- Brittle: breaks with little stretch.
- Toughness: energy absorbed before fracture.`,
8:String.raw`## Density, specific volume, specific weight, specific gravity
- Density: $\rho=\frac mV$. Specific volume: $v=\frac1\rho=\frac Vm$.
- Specific weight: $\gamma=\frac WV=\rho g$.
- Specific gravity: $SG=\frac{\rho}{\rho_{water}}=\frac\gamma{\gamma_{water}}$.
- Water: $\rho=1000\ kg/m^3$, $\gamma=9.81\ kN/m^3$ (62.4 lb/ft³).
## Pressure
- Pressure: $p=\frac FA$.
- Gage pressure in a liquid: $p=\gamma h=SG\,\gamma_wh$.
- Absolute: $p_{abs}=p_{gage}+p_{atm}$. Vacuum: $p_{abs}=p_{atm}-p_{vac}$.
- Layers: $p_{bottom}=p_{top}+\gamma h$.
- Standard atmosphere: 101.325 kPa.
- Pressure depends on depth, not on the container shape.
## Viscosity
- Shear stress: $\tau=\mu\frac{v}y$. Force: $F=\tau A=\mu A\frac vy$.
- Kinematic viscosity: $\nu=\frac\mu\rho$.
- Reynolds number: $Re=\frac{\rho vD}\mu$.
- Linear velocity profile unless told otherwise.
## Compressibility and bulk modulus
- Bulk modulus: $E=-\frac{\Delta p}{\Delta V/V}$.
- Compressibility: $\beta=\frac1E$.
- Volume change: $\Delta V=-\frac{V\Delta p}E$.
## Surface tension and capillarity
- Droplet: $\Delta p=\frac{4\sigma}d=\frac{2\sigma}r$.
- Soap bubble (two surfaces): $\Delta p=\frac{8\sigma}d=\frac{4\sigma}r$.
- Capillary rise: $h=\frac{4\sigma\cos\theta}{\gamma d}$.
- Water in glass rises; mercury is pushed down.
## Manometers and the hydraulic press
- Walk through the fluids: $p_A+\gamma_1h_1-\gamma_2h_2=p_B$.
- Going down adds $\gamma h$; going up subtracts it.
- Hydraulic press: $\frac{F_1}{A_1}=\frac{F_2}{A_2}$.
- Distances move inversely to the areas.
## Hydrostatic force and buoyancy
- Force on a plane surface: $F=\gamma h_cA=p_cA$.
- $h_c$ is depth to the centroid.
- Buoyant force: $B=\gamma_{fluid}V_{sub}$.
- Floating: $SG_{body}=\frac{V_{sub}}{V}\,SG_{fluid}$.
- Weight in fluid: $W_{app}=W_{air}-B$.
## Bernoulli, flow and orifice
- Continuity: $Q=A_1v_1=A_2v_2$. Mass flow: $\dot m=\rho Av$.
- Bernoulli: $\frac p\gamma+\frac{v^2}{2g}+z=constant$.
- Orifice speed: $v=C_v\sqrt{2gh}$.
- Discharge: $Q=CA_0\sqrt{2gh}$, $C=C_cC_v$.
- Pump power: $P=Q\gamma h=Q\Delta p$.`,
9:String.raw`## Temperature
- $K=\,^\circ C+273.15$, $R=\,^\circ F+459.67$.
- $^\circ F=1.8\,^\circ C+32$, $^\circ C=\frac{^\circ F-32}{1.8}$.
- Change: $\Delta ^\circ F=\Delta R=1.8\,\Delta ^\circ C=1.8\,\Delta K$.
- Use kelvin or rankine in gas laws.
## Heat: specific heat, latent heat and mixtures
- Sensible heat: $Q=mc\Delta T=\rho Vc\Delta T$.
- Latent heat: $Q=mL_f$ (melting), $Q=mL_v$ (boiling).
- Mixing: $Q_{lost}=Q_{gained}$.
- Water: $c=4.187\ kJ/kg\cdot K$.
- Temperature stays constant while a phase changes.
## Heat transfer
- Conduction: $P=\frac{kA\Delta T}L$.
- Convection: $P=hA\Delta T$.
- Radiation: $P=\epsilon\sigma AT^4$, $\sigma=5.67\times10^{-8}\ W/m^2K^4$.
- Radiation needs absolute temperature.
## Ideal gas
- $PV=mRT=nR_uT$.
- $R_u=8.314\ kJ/kmol\cdot K$. $R=\frac{R_u}{M}$.
- Use absolute pressure and absolute temperature.
## First law, enthalpy and entropy
- $Q=\Delta U+\Delta KE+\Delta PE+W$.
- Enthalpy: $H=U+PV$, $\Delta H=\Delta U+P\Delta V$.
- Isothermal reversible: $\Delta S=\frac QT$.
- Heat added is positive; work done by the system is positive.
## Processes of an ideal gas
- Isobaric: $W=P(V_2-V_1)=mR(T_2-T_1)$.
- Isometric: $W=0$, $Q=\Delta U=mc_v\Delta T$.
- Isothermal: $W=P_1V_1\ln\frac{V_2}{V_1}$.
- Isentropic: $PV^k=constant$, $k=\frac{c_p}{c_v}$.
- Polytropic: $PV^n=constant$, $W=\frac{P_2V_2-P_1V_1}{1-n}$.
- Relations: $c_p-c_v=R$.
## Carnot cycle
- Work: $W=Q_H-Q_L$.
- Efficiency: $\eta=\frac W{Q_H}=1-\frac{Q_L}{Q_H}=1-\frac{T_L}{T_H}$.
- Refrigerator: $COP_R=\frac{Q_L}{W}=\frac{T_L}{T_H-T_L}$.
- Temperatures in kelvin. No engine beats Carnot.
## Key terms
- Heat: energy moving because of a temperature difference.
- Specific heat: heat to raise 1 kg by 1 K.
- Latent heat: heat for a phase change at constant temperature.
- Enthalpy: internal energy plus $PV$.
- Entropy: measure of disorder; it never falls in an isolated system.
- Isentropic: reversible adiabatic.
- Adiabatic: no heat transfer.
- Absolute zero: 0 K.`
};
