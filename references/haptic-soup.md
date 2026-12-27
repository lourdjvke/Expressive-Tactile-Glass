# Haptic Soup — Goldilocks LRA Synthesis

Human fingertips integrate pulses below ~35ms into continuous motion texture, **only when the
actuator is physically allowed to pulse above its mechanical inertia floor AND decay between
strokes**.

## 1. Why Naive PWM Fails
- **Too Subtle (`1–4ms` ON):** Linear resonant actuators (LRAs) require ~6–8ms just to accelerate
  the mass. Pulses under 5ms disappear completely on real phones.
- **Too Hard (`18ms+` ON with `4ms` OFF):** A 4ms off-gap leaves the mass oscillating at full
  amplitude, turning an intended "swoosh" into a harsh, loud continuous buzz.

## 2. The Goldilocks Calibration Window

| Profile | Pulse ON (`onMs`) | Decay Gap (`offMs`) | Feel |
| :--- | :---: | :---: | :--- |
| `gentle` | `6–11ms` | `18–38ms` | Feather-light silk whisper |
| `balanced` (default) | `7–14ms` | `14–30ms` | Distinct liquid glide with crisp texture |
| `crisp` | `9–17ms` | `12–24ms` | Authoritative mechanical detent |

Formula for step $i$ of $N$ (`amp` normalized `0.08..1.0`):
```js
onMs  = round(minOn + (maxOn - minOn) * amp)
offMs = round(maxOff - (maxOff - minOff) * amp)
```
Higher curve values simultaneously widen the stroke AND slightly tighten cadence; lower curve
values narrow the stroke and widen breathing gaps.

## 3. Acoustic LRA Modeling (Desktop & iOS Safari)
Instead of buzzy triangle/square waves, desktop acoustic preview uses a **damped sine sub-thump**
(`76–124Hz` sweeping down to `48Hz` in `24ms` at `≤6%` gain), matching the resonant weight of
a smartphone haptic engine.
