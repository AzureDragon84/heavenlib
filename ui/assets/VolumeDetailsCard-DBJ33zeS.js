import { r as React, j as jsxRuntime, L as Link } from "./vendor-react-DIn3f8FS.js";
import { I as IconBase, C as Card, F as Flex, T as Typography, s as App, u as Spin, G as Grid } from "./vendor-antd-fitava7F.js";
import { Z as FileDoneIcon, c as api, f as formatAgo, s as errorText } from "./index-CB_ymHI8.js";
import { R as ExportIcon, s as styles } from "./NovelDetails.module-D24Xq6GB.js";

const jsx = jsxRuntime.jsx;

var fieldNumberIcon = {
  icon: {
    tag: "svg",
    attrs: {
      viewBox: "64 64 896 896",
      focusable: "false"
    },
    children: [{
      tag: "path",
      attrs: {
        d: "M508 280h-63.3c-3.3 0-6 2.7-6 6v340.2H433L197.4 282.6c-1.1-1.6-3-2.6-4.9-2.6H126c-3.3 0-6 2.7-6 6v464c0 3.3 2.7 6 6 6h62.7c3.3 0 6-2.7 6-6V405.1h5.7l238.2 348.3c1.1 1.6 3 2.6 5 2.6H508c3.3 0 6-2.7 6-6V286c0-3.3-2.7-6-6-6zm378 413H582c-4.4 0-8 3.6-8 8v48c0 4.4 3.6 8 8 8h304c4.4 0 8-3.6 8-8v-48c0-4.4-3.6-8-8-8zm-152.2-63c52.9 0 95.2-17.2 126.2-51.7 29.4-32.9 44-75.8 44-128.8 0-53.1-14.6-96.5-44-129.3-30.9-34.8-73.2-52.2-126.2-52.2-53.7 0-95.9 17.5-126.3 52.8-29.2 33.1-43.4 75.9-43.4 128.7 0 52.4 14.3 95.2 43.5 128.3 30.6 34.7 73 52.2 126.2 52.2zm-71.5-263.7c16.9-20.6 40.3-30.9 71.4-30.9 31.5 0 54.8 9.6 71 29.1 16.4 20.3 24.9 48.6 24.9 84.9 0 36.3-8.4 64.1-24.8 83.9-16.5 19.4-40 29.2-71.1 29.2-31.2 0-55-10.3-71.4-30.4-16.3-20.1-24.5-47.3-24.5-82.6.1-35.8 8.2-63 24.5-83.2z"
      }
    }]
  },
  name: "field-number",
  theme: "outlined"
};

const FieldNumberIcon = React.forwardRef((props, ref) =>
  React.createElement(IconBase, { ...props, ref, icon: fieldNumberIcon })
);

function isTouchDevice() {
  return typeof window !== "undefined" && window.matchMedia("(hover: none)").matches;
}

// Column preference for chapter grids. The default follows the available width
// (240px per column: one on a phone, two or three on a tablet, four on a
// desktop) and an explicit 1-4 choice is remembered across visits.
const TOC_COLUMNS_KEY = "lncrawl.toc.columns";
const TOC_COLUMN_MIN_WIDTH = 240;

function readStoredColumns() {
  try {
    const value = parseInt(window.localStorage.getItem(TOC_COLUMNS_KEY) || "", 10);
    if (value >= 1 && value <= 4) {
      return value;
    }
  } catch (error) {
    // Private mode or a blocked storage API: fall back to automatic columns.
  }
  return 0;
}

function useTocColumns(containerRef, ready = true) {
  const { lg, md, sm } = Grid.useBreakpoint();
  const [preference, setPreference] = React.useState(readStoredColumns);
  const [width, setWidth] = React.useState(0);

  React.useEffect(() => {
    const element = containerRef.current;
    if (!ready || !element || typeof ResizeObserver === "undefined") {
      return undefined;
    }
    const observer = new ResizeObserver(entries => {
      const entry = entries[0];
      if (entry) {
        setWidth(entry.contentRect.width);
      }
    });
    observer.observe(element);
    setWidth(element.clientWidth);
    return () => observer.disconnect();
  }, [containerRef, ready]);

  const automatic = width > 0
    ? Math.max(1, Math.min(4, Math.floor(width / TOC_COLUMN_MIN_WIDTH)))
    : lg ? 4 : md ? 3 : sm ? 2 : 1;

  const choose = React.useCallback(value => {
    setPreference(value);
    try {
      if (value) {
        window.localStorage.setItem(TOC_COLUMNS_KEY, String(value));
      } else {
        window.localStorage.removeItem(TOC_COLUMNS_KEY);
      }
    } catch (error) {
      // Not being able to persist the choice is not worth interrupting anyone.
    }
  }, []);

  return { cols: preference || automatic, preference, choose };
}

const titleStyle = {
  flex: 1,
  minWidth: 0,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap"
};

const ChapterCell = ({
  chapter,
  read,
  language,
  current,
  selecting,
  selected,
  onToggle,
  onDownload
}) => {
  const href = `/read/${chapter.id}${language ? `/${language}` : ""}`;
  return jsx("div", {
    className: styles.rowItem,
    onClick: selecting ? () => onToggle?.(chapter) : undefined,
    style: {
      height: "100%",
      minWidth: 0,
      display: "flex",
      alignItems: "center",
      gap: 6,
      padding: "0 6px",
      borderRadius: 6,
      cursor: selecting ? "pointer" : undefined,
      background: chapter.id === current ? "rgba(22, 119, 255, 0.12)" : undefined
    },
    children: [
      selecting
        ? jsx("span", {
            style: {
              flexShrink: 0,
              width: 14,
              textAlign: "center",
              color: selected ? "#1677ff" : "rgba(0, 0, 0, 0.25)"
            },
            children: selected ? "◉" : "○"
          })
        : null,
      jsx("span", {
        className: read ? styles.serialRead : styles.serial,
        style: { flexShrink: 0 },
        children: chapter.serial
      }),
      selecting
        ? jsx("span", { title: chapter.title, style: titleStyle, children: chapter.title })
        : jsx(Link, { to: href, title: chapter.title, style: titleStyle, children: chapter.title }),
      chapter.updated_at
        ? jsx("span", {
            className: styles.rowMeta,
            title: new Date(chapter.updated_at * 1000).toLocaleString(),
            children: formatAgo(chapter.updated_at)
          })
        : null,
      jsx("span", {
        style: { flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 4 },
        children: [
          jsx("span", {
            title: chapter.is_available ? "Chapter is available" : "Chapter is not downloaded",
            style: {
              display: "inline-flex",
              color: chapter.is_available ? "#49aa19" : "rgba(255, 255, 255, 0.28)"
            },
            children: chapter.is_available
              ? jsx(FileDoneIcon, { style: { fontSize: 14 } })
              : "·"
          }),
          onDownload && !chapter.is_available
            ? jsx("span", {
                role: "button",
                title: "Download this chapter",
                onClick: event => {
                  event.preventDefault();
                  event.stopPropagation();
                  onDownload(chapter);
                },
                style: { cursor: "pointer", color: "#1677ff" },
                children: "⇣"
              })
            : null,
          chapter.url
            ? jsx("a", {
                href: chapter.url,
                target: "_blank",
                rel: "nofollow noreferrer noopener",
                title: "Open the source page",
                style: { display: "inline-flex", color: "inherit", opacity: 0.65 },
                onClick: event => event.stopPropagation(),
                children: jsx(ExportIcon, { style: { fontSize: 14 } })
              })
            : null
        ]
      })
    ]
  });
};

const xs = ({
  volume,
  inner,
  hideChapters,
  history = {},
  language,
  currentChapterId,
  showTitleLink
}) => {
  const [message, holder] = App.useMessage();
  const [loading, setLoading] = React.useState(true);
  const [chapters, setChapters] = React.useState([]);
  const gridRef = React.useRef(null);
  const { cols, preference } = useTocColumns(gridRef, !loading && chapters.length > 0);

  React.useEffect(() => {
    if (hideChapters) {
      setChapters([]);
      setLoading(false);
      return undefined;
    }
    let cancelled = false;
    setLoading(true);
    api
      .get(`/api/novel/${volume.novel_id}/toc`, {
        params: language ? { language } : undefined
      })
      .then(({ data }) => {
        if (cancelled) {
          return;
        }
        setChapters((data.chapters || []).filter(chapter => chapter.volume_id === volume.id));
      })
      .catch(error => {
        if (!cancelled) {
          message.error(errorText(error));
          setChapters([]);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [volume.id, volume.novel_id, hideChapters, language, message]);

  const rows = React.useMemo(() => {
    const out = [];
    for (let index = 0; index < chapters.length; index += cols) {
      out.push(chapters.slice(index, index + cols));
    }
    return out;
  }, [chapters, cols]);

  return jsx(Card, {
    type: inner ? "inner" : undefined,
    title: inner ? undefined : showTitleLink
      ? jsx(Link, { to: `/volume/${volume.id}${language ? `/${language}` : ""}`, children: volume.title })
      : volume.title,
    variant: inner ? "borderless" : undefined,
    styles: {
      body: { padding: 10, paddingTop: 5 },
      title: { fontSize: 22, whiteSpace: "wrap" }
    },
    children: [
      holder,
      !inner && jsx("div", {
        className: styles.wrap,
        children: jsx("div", {
          className: styles.meta,
          children: [
            jsx("div", {
              className: styles.stat,
              children: [
                jsx("span", { className: styles.statIcon, children: jsx(FieldNumberIcon, {}) }),
                jsx("span", {
                  className: styles.statText,
                  children: [
                    jsx("span", { className: styles.statLabel, children: "Serial" }),
                    jsx("span", { className: styles.statValue, children: volume.serial })
                  ]
                })
              ]
            }),
            jsx("div", {
              className: styles.stat,
              children: [
                jsx("span", { className: styles.statIcon, children: jsx(FieldNumberIcon, {}) }),
                jsx("span", {
                  className: styles.statText,
                  children: [
                    jsx("span", { className: styles.statLabel, children: "Chapters" }),
                    jsx("span", {
                      className: styles.statValue,
                      children: Intl.NumberFormat("en").format(volume.chapter_count ?? 0)
                    })
                  ]
                })
              ]
            }),
            jsx("div", {
              className: styles.stat,
              children: [
                jsx("span", { className: styles.statIcon, children: jsx(FieldNumberIcon, {}) }),
                jsx("span", {
                  className: styles.statText,
                  children: [
                    jsx("span", { className: styles.statLabel, children: "Last Update" }),
                    jsx("span", { className: styles.statValue, children: formatAgo(volume.updated_at) })
                  ]
                })
              ]
            })
          ]
        })
      }),
      hideChapters
        ? null
        : loading
          ? jsx(Flex, {
              align: "center",
              justify: "center",
              children: jsx(Spin, { size: "large", style: { margin: "50px 0" } })
            })
          : chapters.length
            ? jsx("div", {
                ref: gridRef,
                style: { maxHeight: "70vh", overflowY: "auto" },
                children: rows.map((items, index) => jsx("div", {
                  key: `row-${index}`,
                  style: {
                    display: "grid",
                    gridTemplateColumns: preference
                      ? `repeat(${cols}, minmax(0, 1fr))`
                      : "repeat(auto-fill, minmax(240px, 1fr))",
                    columnGap: 6,
                    height: 40
                  },
                  children: items.map(chapter => jsx(ChapterCell, {
                    key: chapter.id,
                    chapter,
                    read: !!history[chapter.id],
                    language,
                    current: currentChapterId
                  }))
                }))
              })
            : null
    ]
  });
};

export { FieldNumberIcon as R, xs as V, isTouchDevice as i, ChapterCell as c, useTocColumns as h };
