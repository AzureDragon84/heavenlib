import { k, q as R, r as a, j as e, N as I } from "./vendor-react-DIn3f8FS.js";
import { A as b } from "./AuthHeading-Br10rLFD.js";
import { i as v, a0 as E, c as h, s as g } from "./index-CB_ymHI8.js";
import { P } from "./PasswordStrength-z60-2NJE.js";
import { E as o, F as f, u as S, g as x, h as B, Y as F, B as C, T as N, O as T } from "./vendor-antd-fitava7F.js";
import { R as A } from "./SafetyOutlined-D0OQVLwx.js";
import { R as $ } from "./MailOutlined-C0Xnabi5.js";
import { R as z } from "./LockOutlined-B0TiZoAN.js";
import "./vendor-redux-C7l8XcTz.js";
const Y = () => {
  const n = k();
  const [l] = R();
  const r = a.useMemo(() => l.get("token"), [l]);
  const [c] = o.useForm();
  const w = o.useWatch("password", c);
  const [m, j] = a.useState();
  const [p, s] = a.useState();
  const [u, i] = a.useState(true);
  a.useEffect(() => {
    (async () => {
      try {
        i(true);
        s(undefined);
        if (!E(r)) {
          return s("Invalid token");
        }
        const t = await h.get("/api/auth/me", {
          headers: {
            Authorization: `Bearer ${r}`
          }
        });
        j(t.data);
      } catch (t) {
        s(g(t));
      } finally {
        i(false);
      }
    })();
  }, [r]);
  const y = async d => {
    if (r) {
      i(true);
      s(undefined);
      try {
        await h.post("/api/auth/reset-password-with-token", d, {
          headers: {
            Authorization: `Bearer ${r}`
          }
        });
        n("/login");
      } catch (t) {
        s(g(t, "Oops! Something went wrong."));
      } finally {
        i(false);
      }
    }
  };
  if (u) {
    return e.jsx(f, {
      align: "center",
      justify: "center",
      children: e.jsx(S, {
        size: "large",
        style: {
          margin: "100px 0"
        }
      })
    });
  } else if (m) {
    return e.jsxs(e.Fragment, {
      children: [e.jsx(b, {
        icon: e.jsx(A, {}),
        title: "Set a new password",
        subtitle: "Choose a strong password to secure your account."
      }), e.jsxs(o, {
        form: c,
        onFinish: y,
        size: "large",
        layout: "vertical",
        requiredMark: false,
        labelCol: {
          style: {
            padding: 0
          }
        },
        children: [e.jsx(o.Item, {
          name: "email",
          label: "Email",
          initialValue: m.email,
          children: e.jsx(x, {
            disabled: true,
            prefix: e.jsx($, {}),
            autoComplete: "email",
            placeholder: "Enter email"
          })
        }), e.jsx(o.Item, {
          name: "password",
          label: "New password",
          rules: [{
            required: true,
            message: "Please enter a password"
          }, {
            min: 6,
            message: "Password must be at least 6 characters"
          }],
          children: e.jsx(x.Password, {
            prefix: e.jsx(z, {}),
            placeholder: "New password",
            autoComplete: "new-password"
          })
        }), e.jsx(P, {
          value: w
        }), !!p && e.jsx(B, {
          style: {
            marginTop: 6
          },
          type: "warning",
          showIcon: true,
          title: p,
          closable: {
            onClose: () => s("")
          }
        }), e.jsx(F, {
          style: {
            marginTop: 20,
            marginBottom: 0
          },
          children: e.jsx(C, {
            block: true,
            className: v.cta,
            type: "primary",
            htmlType: "submit",
            loading: u,
            children: "Reset password"
          })
        }), e.jsx(f, {
          justify: "center",
          style: {
            marginTop: 18
          },
          children: e.jsxs(N.Link, {
            onClick: () => n("/login"),
            children: [e.jsx(T, {}), " Back to login"]
          })
        })]
      })]
    });
  } else {
    return e.jsx(I, {
      to: "/forgot-password",
      replace: true
    });
  }
};
export { Y as ResetPasswordPage };