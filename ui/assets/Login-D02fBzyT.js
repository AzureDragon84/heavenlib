import { k as x, r as l, j as e } from "./vendor-react-DIn3f8FS.js";
import { A as j } from "./AuthHeading-Br10rLFD.js";
import { u as c, i as f, S as y, c as w, g as b, A as k, s as C } from "./index-CB_ymHI8.js";
import { E as s, g as m, F, T as p, h as I, Y as S, B as u, D as v } from "./vendor-antd-fitava7F.js";
import { R as E } from "./MailOutlined-C0Xnabi5.js";
import { R as L } from "./LockOutlined-B0TiZoAN.js";
import "./vendor-redux-C7l8XcTz.js";
const z = () => {
  const o = x();
  const [d] = s.useForm();
  const [a, r] = l.useState();
  const [i, n] = l.useState(false);
  const g = async h => {
    n(true);
    r(undefined);
    try {
      const t = await w.post("/api/auth/login", h);
      b.dispatch(k.action.login(t.data));
    } catch (t) {
      r(C(t, "Oops! Something went wrong."));
    } finally {
      n(false);
    }
  };
  return e.jsxs(e.Fragment, {
    children: [e.jsx(j, {
      icon: e.jsx(c, {}),
      title: "Welcome back",
      subtitle: "Sign in to pick up right where you left off."
    }), e.jsxs(s, {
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
      children: [e.jsx(s.Item, {
        name: "email",
        label: "Email",
        rules: [{
          required: true
        }],
        children: e.jsx(m, {
          prefix: e.jsx(E, {}),
          placeholder: "you@example.com",
          autoComplete: "current-user"
        })
      }), e.jsx(s.Item, {
        name: "password",
        label: "Password",
        rules: [{
          required: true
        }],
        children: e.jsx(m.Password, {
          prefix: e.jsx(L, {}),
          placeholder: "Enter password",
          autoComplete: "current-password"
        })
      }), e.jsx(F, {
        justify: "end",
        children: e.jsx(p.Link, {
          onClick: () => o("/forgot-password"),
          children: "Forgot password?"
        })
      }), !!a && e.jsx(I, {
        style: {
          marginTop: 14
        },
        type: "warning",
        showIcon: true,
        title: a,
        closable: {
          onClose: () => r("")
        }
      }), e.jsx(S, {
        style: {
          marginTop: 20,
          marginBottom: 0
        },
        children: e.jsx(u, {
          block: true,
          className: f.cta,
          type: "primary",
          htmlType: "submit",
          loading: i,
          disabled: i,
          icon: e.jsx(c, {}),
          children: "Login"
        })
      }), e.jsx("div", {
        style: {
          marginTop: 12
        },
        children: e.jsx(y, {
          hideLoginSuggest: true
        })
      }), e.jsx(v, {
        plain: true,
        style: {
          marginBottom: 12
        },
        children: e.jsx(p.Text, {
          type: "secondary",
          style: {
            fontSize: 12
          },
          children: "New to Lightnovel Crawler?"
        })
      }), e.jsx(u, {
        block: true,
        shape: "round",
        onClick: () => o("/signup"),
        children: "Create a new account"
      })]
    })]
  });
};
export { z as LoginPage };