import { k as f, r, j as e } from "./vendor-react-DIn3f8FS.js";
import { A as h } from "./AuthHeading-Br10rLFD.js";
import { i as j, c as k, s as w } from "./index-CB_ymHI8.js";
import { E as a, g as F, h as c, Y as T, B as b, F as m, T as u, O as I } from "./vendor-antd-fitava7F.js";
import { R as E } from "./SafetyOutlined-D0OQVLwx.js";
import { R } from "./MailOutlined-C0Xnabi5.js";
import "./vendor-redux-C7l8XcTz.js";
const q = () => {
  const p = f();
  const [d] = a.useForm();
  const [o, t] = r.useState();
  const [s, i] = r.useState(false);
  const [n, l] = r.useState(false);
  const g = async y => {
    if (!s) {
      l(true);
      i(false);
      t(undefined);
      try {
        await k.post("/api/auth/send-password-reset-link", y);
        i(true);
      } catch (x) {
        t(w(x, "Oops! Something went wrong."));
      } finally {
        l(false);
      }
    }
  };
  return e.jsxs(e.Fragment, {
    children: [e.jsx(h, {
      icon: e.jsx(E, {}),
      title: "Forgot password?",
      subtitle: "Enter your email and we'll send a reset link."
    }), e.jsxs(a, {
      form: d,
      onFinish: g,
      size: "large",
      layout: "vertical",
      requiredMark: false,
      labelCol: {
        style: {
          padding: 0
        }
      },
      children: [e.jsx(a.Item, {
        name: "email",
        label: "Email",
        rules: [{
          required: true,
          message: "Please enter your email"
        }, {
          type: "email",
          message: "Please enter a valid email"
        }],
        children: e.jsx(F, {
          prefix: e.jsx(R, {}),
          placeholder: "you@example.com",
          autoComplete: "current-user",
          disabled: s
        })
      }), o ? e.jsx(c, {
        style: {
          marginTop: 6
        },
        type: "warning",
        showIcon: true,
        title: o,
        closable: {
          onClose: () => t("")
        }
      }) : s ? e.jsx(c, {
        style: {
          marginTop: 6
        },
        type: "success",
        showIcon: true,
        title: "Check your email",
        description: "We've sent you a link to reset your password."
      }) : null, s ? e.jsx(m, {
        justify: "center",
        style: {
          marginTop: 20
        },
        children: e.jsx(u.Link, {
          href: "/forgot-password",
          children: "Didn't get the link? Try again"
        })
      }) : e.jsx(T, {
        style: {
          marginTop: 20,
          marginBottom: 0
        },
        children: e.jsx(b, {
          block: true,
          className: j.cta,
          type: "primary",
          htmlType: "submit",
          loading: n,
          disabled: n,
          children: "Send reset link"
        })
      }), e.jsx(m, {
        justify: "center",
        style: {
          marginTop: 18
        },
        children: e.jsxs(u.Link, {
          onClick: () => p("/login"),
          children: [e.jsx(I, {}), " Back to login"]
        })
      })]
    })]
  });
};
export { q as ForgotPasswordPage };