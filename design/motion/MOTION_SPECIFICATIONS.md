# WorkRadar V4.1 — Motion Specifications

| Interaction / Element | Trigger | Duration & Easing | Reduced-Motion Alternative |
| :--- | :--- | :--- | :--- |
| `spring-pop` (Badges, Chips, Selection) | Click / Select | `320ms cubic-bezier(0.34, 1.56, 0.64, 1)` | Instant state change |
| `card-hover` (Bento & Priority Cards) | Hover / Focus | `180ms cubic-bezier(0.2, 0, 0, 1)` | Static border/color highlight |
| `drawer-slide` (Drawers & Bottom Sheets) | Open / Close | `280ms cubic-bezier(0.16, 1, 0.3, 1)` | Instant mount/unmount |
| `radar-ring-spin` (Radar Outer Ring) | Active / Scanning | `9000ms linear infinite` | Static dashed ring |
| `radar-halo-pulse` (Radar Inner Halo) | Active / Scanning | `2800ms ease-in-out infinite` | Static halo |
| `check-pop` (Mark Done) | Local completion | `320ms cubic-bezier(0.34, 1.56, 0.64, 1)` | Instant checkmark |
| `skeleton-pulse` (Loading) | Data loading | `2000ms ease-in-out infinite` | Static muted surface fill |

**Critical Rule:** Entrance animations must never start at `opacity: 0` if they delay access to critical work items or priorities.
