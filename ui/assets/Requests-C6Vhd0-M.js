import { k as useNavigate, q as useSearchParams, r as React, j as e, L as Link } from "./vendor-react-DIn3f8FS.js";
import { J as JobList } from "./index-d8gpD6xd.js";
import { A as userSlice, k as RequestsIcon, c as api, g as store, V as requestPrefs, s as errorMessage, w as brandLogo, r as BookOutlined, t as GlobalOutlined, m as WarningOutlined, aa as SearchOutlined } from "./index-CB_ymHI8.js";
import { j as useAppSelector } from "./vendor-redux-C7l8XcTz.js";
import { G as Grid, t as theme, F as Flex, g as Input, B as Button, J as Switch } from "./vendor-antd-fitava7F.js";
import { R as SendOutlined } from "./SendOutlined-Ba3_fSlI.js";
import { R as InfoCircleOutlined } from "./InfoCircleOutlined-DeubvcEM.js";
import { c as cleanUrl } from "./url-DQ6diVm5.js";
const inputStyle = {
  flex: 1,
  minWidth: 0,
  height: 50,
  borderRadius: 12,
  background: "#1b1f24",
  fontFamily: "'IBM Plex Serif', Georgia, serif",
  fontSize: 17
};
const submitStyle = {
  height: 50,
  padding: "0 22px",
  borderRadius: 12,
  background: "#2e7d46",
  borderColor: "rgba(255,255,255,.08)",
  fontWeight: 600,
  fontSize: 15,
  flexShrink: 0
};
const linkStyle = {
  color: "#6fd1a0",
  textDecoration: "none"
};
const metaLabelStyle = {
  fontSize: 13,
  fontWeight: 600,
  lineHeight: 1.4,
  color: "rgba(255,255,255,.82)"
};
const metaHintStyle = {
  fontSize: 12,
  lineHeight: 1.4,
  color: "rgba(255,255,255,.45)"
};
const modeButtonStyle = active => ({
  position: "relative",
  height: "auto",
  padding: "6px 6px",
  borderRadius: 0,
  fontSize: 12.5,
  fontWeight: 600,
  lineHeight: 1.4,
  color: active ? "#fff" : "rgba(255,255,255,.55)",
  background: "transparent"
});
const modeUnderlineStyle = {
  position: "absolute",
  left: 6,
  right: 6,
  bottom: 0,
  height: 2,
  borderRadius: 2,
  background: "linear-gradient(90deg,#6fe3c8,#a9d134)"
};
const tipsStyle = {
  display: "flex",
  flexDirection: "column",
  gap: 7,
  marginTop: 18,
  paddingTop: 14,
  borderTop: "1px solid rgba(255,255,255,.07)"
};
const tipStyle = {
  display: "flex",
  alignItems: "flex-start",
  gap: 7,
  fontSize: 12.5,
  lineHeight: 1.5,
  color: "rgba(255,255,255,.5)"
};
const tipIconStyle = {
  marginTop: 3,
  fontSize: 13,
  color: "#6fe3c8",
  opacity: .85,
  flexShrink: 0
};
const ModeButton = ({
  active,
  icon,
  label,
  onClick
}) => e.jsxs(Button, {
  type: "text",
  icon: e.jsx(icon, {}),
  onClick,
  "aria-pressed": active,
  style: modeButtonStyle(active),
  children: [label, active && e.jsx("span", {
    "aria-hidden": "true",
    style: modeUnderlineStyle
  })]
});
const Tip = ({
  icon,
  children
}) => e.jsxs("div", {
  style: tipStyle,
  children: [e.jsx(icon, {
    style: tipIconStyle
  }), e.jsx("span", {
    children
  })]
});
const RequestNovelForm = () => {
  const navigate = useNavigate();
  const metadataOnly = useAppSelector(requestPrefs.select.fetchMetadataOnlyForNewRequests);
  const [mode, setMode] = React.useState("url");
  const [value, setValue] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState();
  const isSearch = mode === "search";
  const switchMode = React.useCallback(next => {
    setMode(next);
    setValue("");
    setError(undefined);
  }, []);
  const submit = React.useCallback(async () => {
    if (loading) return;
    const text = value.trim();
    setError(undefined);
    if (isSearch) {
      if (text.length < 4) {
        setError("Enter at least 4 characters of the title.");
        return;
      }
    } else {
      let parsed;
      try {
        parsed = new URL(text);
      } catch {
        parsed = null;
      }
      if (!parsed || !/^https?:$/.test(parsed.protocol)) {
        setError("Enter the full novel page URL starting with http:// or https://.");
        return;
      }
    }
    setLoading(true);
    try {
      const {
        data
      } = isSearch ? await api.post("/api/job/create/search-sources", {
        query: text
      }) : await api.post("/api/job/create/fetch-novels", {
        urls: [text],
        full: !metadataOnly
      });
      if (!data || !data.id) {
        throw new Error("No job was created.");
      }
      navigate(`/job/${data.id}`);
    } catch (err) {
      setError(errorMessage(err, isSearch ? "Search failed." : "Could not submit the request."));
    } finally {
      setLoading(false);
    }
  }, [value, isSearch, metadataOnly, loading, navigate]);
  const onChange = React.useCallback(event => {
    const next = event.target.value;
    setValue(isSearch ? next : cleanUrl(next));
  }, [isSearch]);
  return e.jsx("div", {
    children: e.jsxs(e.Fragment, {
      children: [e.jsxs(Flex, {
        align: "center",
        justify: "space-between",
        gap: 12,
        wrap: true,
        style: {
          marginBottom: 16
        },
        children: [e.jsxs(Flex, {
          align: "center",
          gap: 12,
          style: {
            minWidth: 0
          },
          children: [e.jsx(Flex, {
            align: "center",
            justify: "center",
            style: {
              width: 40,
            height: 40,
            borderRadius: 12,
            border: "1px solid rgba(255,255,255,.14)",
            background: "linear-gradient(150deg, rgba(0,149,135,.34), rgba(18,85,160,.20))",
            flexShrink: 0
          },
          children: e.jsx("img", {
            src: brandLogo,
            alt: "",
            style: {
              width: 24,
              height: 24
            }
          })
        }), e.jsx("h2", {
          style: {
            margin: 0,
            fontSize: "clamp(22px, 3.2vw, 24px)",
            fontWeight: 600,
            lineHeight: 1.2,
            letterSpacing: "-.01em",
            fontFamily: "'IBM Plex Sans', system-ui, sans-serif"
          },
          children: "Request a Novel"
        })]}), e.jsxs(Flex, {
          align: "center",
          gap: 2,
          style: {
            marginLeft: "auto"
          },
          children: [e.jsx(ModeButton, {
            active: !isSearch,
            icon: BookOutlined,
            label: "Submit by URL",
            onClick: () => switchMode("url")
          }), e.jsx(ModeButton, {
            active: isSearch,
            icon: SearchOutlined,
            label: "Search by Title",
            onClick: () => switchMode("search")
          })]
        })]
      }), e.jsxs(Flex, {
        gap: 10,
        align: "stretch",
        children: [e.jsx(Input, {
          value,
          onChange,
          onPressEnter: submit,
          placeholder: isSearch ? "Search novels by title…" : "Enter novel page URL",
          spellCheck: false,
          autoComplete: isSearch ? "novel-title" : "novel-page-url",
          maxLength: isSearch ? 50 : undefined,
          "aria-label": isSearch ? "Novel title" : "Novel page URL",
          style: inputStyle
        }), e.jsx(Button, {
          type: "primary",
          size: "large",
          icon: e.jsx(isSearch ? SearchOutlined : SendOutlined, {}),
          loading,
          onClick: submit,
          style: submitStyle,
          children: isSearch ? "Search" : "Submit"
        })]
      }), !!error && e.jsx("div", {
        role: "alert",
        style: {
          marginTop: 8,
          color: "#ff7875",
          fontSize: 13
        },
        children: error
      }), !isSearch && e.jsxs(Flex, {
        align: "flex-start",
        gap: 10,
        style: {
          marginTop: 12
        },
        children: [e.jsx(Switch, {
          checked: !!metadataOnly,
          onChange: checked => store.dispatch(requestPrefs.action.setFetchMetadataOnlyForNewRequests(checked)),
          "aria-label": "Fetch metadata only"
        }), e.jsxs("span", {
          style: {
            display: "grid",
            gap: 2
          },
          children: [e.jsx("span", {
            style: metaLabelStyle,
            children: "Fetch metadata only"
          }), e.jsx("span", {
            style: metaHintStyle,
            children: "You can download chapters & build ebooks later."
          })]
        })]
      }), e.jsx("div", {
        style: tipsStyle,
        children: isSearch ? e.jsxs(e.Fragment, {
          children: [e.jsxs(Tip, {
            icon: BookOutlined,
            children: ["Check the ", e.jsx(Link, {
              to: "/novels",
              style: linkStyle,
              children: "Novels page"
            }), " first — your novel may already be available."]
          }), e.jsxs(Tip, {
            icon: WarningOutlined,
            children: ["Only ", e.jsx(Link, {
              to: "/sources?feat=search&sort=total_novels",
              style: linkStyle,
              children: "search-enabled sources"
            }), " appear in results."]
          }), e.jsx(Tip, {
            icon: GlobalOutlined,
            children: "For the best match, find the exact novel URL and use Submit by URL instead."
          })]
        }) : e.jsxs(e.Fragment, {
          children: [e.jsxs(Tip, {
            icon: GlobalOutlined,
            children: ["Enter a URL from any of the ", e.jsx(Link, {
              to: "/sources?sort=total_novels",
              style: linkStyle,
              children: "supported sources"
            }), "."]
          }), e.jsx(Tip, {
            icon: InfoCircleOutlined,
            children: "The page should contain the title, cover, author, synopsis and chapter list."
          }), e.jsx(Tip, {
            icon: WarningOutlined,
            children: "Must begin with http:// or https:// — partial URLs won't be accepted."
          })]
        })
      })]
    })
  });
};
const RequestsTabs = ({
  active,
  isLocal,
  onChange,
  breakpoint
}) => {
  const tabs = isLocal ? [{
    key: "my",
    label: "My Requests"
  }] : [{
    key: "my",
    label: "My Requests"
  }, {
    key: "all",
    label: "All Requests"
  }];
  return e.jsx("div", {
    role: "tablist",
    "aria-label": "Request filters",
    style: {
      display: "flex",
      alignItems: "center",
      gap: breakpoint.lg ? 28 : 20
    },
    children: tabs.map(tab => e.jsxs("button", {
      type: "button",
      role: "tab",
      "aria-selected": active === tab.key,
      onClick: () => onChange(tab.key),
      style: {
        position: "relative",
        padding: "0 0 7px",
        border: 0,
        background: "transparent",
        cursor: "pointer",
        fontFamily: "inherit",
        fontSize: breakpoint.lg ? 23 : 20,
        fontWeight: 600,
        letterSpacing: "-.01em",
        color: active === tab.key ? "#fff" : "rgba(255,255,255,.55)"
      },
      children: [tab.label, active === tab.key && e.jsx("span", {
        "aria-hidden": "true",
        style: {
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 3,
          borderRadius: 3,
          background: "linear-gradient(90deg,#6fe3c8,#a9d134)"
        }
      })]
    }, tab.key))
  });
};
const W = () => {
  const t = Grid.useBreakpoint();
  const {
    token: s
  } = theme.useToken();
  const r = useAppSelector(userSlice.select.user);
  const m = useAppSelector(userSlice.select.isAdmin);
  const a = useAppSelector(userSlice.select.isLocal);
  const [p, x] = useSearchParams();
  const o = React.useMemo(() => a ? "my" : p.get("tab") || (m ? "all" : "my"), [p, m, a]);
  const changeTab = React.useCallback(tab => x({
    tab
  }), [x]);
  return e.jsxs(e.Fragment, {
    children: [e.jsx(RequestNovelForm, {}), e.jsx("div", {
      style: {
        margin: "22px 0 18px",
        borderTop: "1px solid rgba(255,255,255,.1)"
      }
    }), e.jsxs(Flex, {
      align: "center",
      gap: 14,
      style: {
        marginBottom: 4,
        flexShrink: 0
      },
      children: [e.jsx(Flex, {
        align: "center",
        justify: "center",
        style: {
          width: t.lg ? 52 : 42,
          height: t.lg ? 52 : 42,
          borderRadius: 14,
          background: `linear-gradient(135deg, ${s.colorPrimary}, ${s.colorInfo})`,
          boxShadow: `0 8px 24px -8px ${s.colorInfo}`,
          flexShrink: 0
        },
        children: e.jsx(RequestsIcon, {
          style: {
            fontSize: t.lg ? 26 : 22,
            color: "#fff"
          }
        })
      }), e.jsx(RequestsTabs, {
        active: o,
        isLocal: a,
        onChange: changeTab,
        breakpoint: t
      })]
    }), e.jsx("div", {
      style: {
        paddingBottom: t.lg ? 0 : 8
      },
      children: e.jsx(JobList, {
        autoRefresh: true,
        userId: o === "my" ? r == null ? undefined : r.id : undefined
      }, o)
    })]
  });
};
export { W as RequestsPage };
