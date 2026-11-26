import { r as React, k as useNavigate, j as jsxRuntime, L as Link } from "./vendor-react-DIn3f8FS.js";
import { S as SectionCard } from "./SectionCard-CsYoAfVs.js";
import { B as ContinueIcon, D as selection, Z as FileDoneIcon, c as api, f as formatAgo, s as errorText } from "./index-CB_ymHI8.js";
import { u as useDispatch, j as useSelector } from "./vendor-redux-C7l8XcTz.js";
import { I as IconBase, F as Flex, T as Typography, s as App, u as Spin, B as Button, a9 as Checkbox } from "./vendor-antd-fitava7F.js";
import { R as ExportIcon, s as styles } from "./NovelDetails.module-D24Xq6GB.js";
import { h as useTocColumns } from "./VolumeDetailsCard-DBJ33zeS.js";
import { R as UnorderedListIcon } from "./UnorderedListOutlined-BT61LTg5.js";

const jsx = jsxRuntime.jsx;

// A source that publishes no volumes still needs a table of contents, so its
// chapters are grouped into readable ranges instead of a fake "Volume 1".
const TOC_CHUNK = 100;
const LONG_TITLE = 48;
const NARROW_QUERY = "(max-width: 480px)";
const LATEST_COUNT = 5;

// Which panels are folded away, remembered per novel. A missing entry means
// "never touched": the first visit folds every volume but the one being read.
const TOC_COLLAPSED_KEY = "lncrawl.toc.collapsed";
// Volumes the crawler invented per 100 chapters are titled by their range.
const RANGE_TITLE = /^chapters?\s+\d/i;

function readCollapsed(novelId) {
  try {
    const raw = window.localStorage.getItem(`${TOC_COLLAPSED_KEY}:${novelId}`);
    return raw === null ? null : new Set(JSON.parse(raw) || []);
  } catch (error) {
    return null;
  }
}

function writeCollapsed(novelId, keys) {
  try {
    window.localStorage.setItem(`${TOC_COLLAPSED_KEY}:${novelId}`, JSON.stringify([...keys]));
  } catch (error) {
    // Not being able to persist the fold state is not worth interrupting anyone.
  }
}

function useMediaQuery(query) {
  const [matches, setMatches] = React.useState(() =>
    typeof window !== "undefined" && window.matchMedia ? window.matchMedia(query).matches : false
  );
  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) {
      return undefined;
    }
    const mql = window.matchMedia(query);
    const handle = event => setMatches(event.matches);
    setMatches(mql.matches);
    if (mql.addEventListener) {
      mql.addEventListener("change", handle);
      return () => mql.removeEventListener("change", handle);
    }
    mql.addListener(handle);
    return () => mql.removeListener(handle);
  }, [query]);
  return matches;
}

const makeIcon = (name, paths, filled) => ({
  icon: {
    tag: "svg",
    attrs: { viewBox: "64 64 896 896", focusable: "false" },
    children: (Array.isArray(paths) ? paths : [paths]).map(d => ({ tag: "path", attrs: { d } }))
  },
  name,
  theme: filled ? "filled" : "outlined"
});

const iconComponent = icon =>
  React.forwardRef((props, ref) => React.createElement(IconBase, { ...props, ref, icon }));

// The same antd arrow the original collapse used; the wrapper rotates it.
const ChevronIcon = iconComponent(makeIcon(
  "right",
  "M765.7 486.8L314.9 134.7A7.97 7.97 0 00302 141v77.3c0 4.9 2.3 9.6 6.1 12.6l360 281.1-360 281.1c-3.9 3-6.1 7.7-6.1 12.6V883c0 6.7 7.7 10.4 12.9 6.3l450.8-352.1a31.96 31.96 0 000-50.4z"
));

const DownloadIcon = iconComponent(makeIcon(
  "download",
  "M505.7 661a8 8 0 0012.6 0l112-141.7c4.1-5.2.4-12.9-6.3-12.9h-74.1V168c0-4.4-3.6-8-8-8h-60c-4.4 0-8 3.6-8 8v338.3H400c-6.7 0-10.4 7.7-6.3 12.9l112 141.8zM878 626h-60c-4.4 0-8 3.6-8 8v154H214V634c0-4.4-3.6-8-8-8h-60c-4.4 0-8 3.6-8 8v198c0 17.7 14.3 32 32 32h684c17.7 0 32-14.3 32-32V634c0-4.4-3.6-8-8-8z"
));

const FailedIcon = iconComponent(makeIcon(
  "close-circle",
  "M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm165.4 618.2l-66-.3L512 563.4l-99.3 118.4-66.1.3c-4.4 0-8-3.5-8-8 0-1.9.7-3.7 1.9-5.2l130.1-155L340.5 359a8.32 8.32 0 01-1.9-5.2c0-4.4 3.6-8 8-8l66.1.3L512 464.6l99.3-118.4 66-.3c4.4 0 8 3.5 8 8 0 1.9-.7 3.7-1.9 5.2L553.5 514l130 155c1.2 1.5 1.9 3.3 1.9 5.2 0 4.4-3.6 8-8 8z",
  true
));

const checkSquareIcon = makeIcon(
  "check-square",
  [
    "M433.1 657.7a31.8 31.8 0 0051.7 0l210.6-292c3.8-5.3 0-12.7-6.5-12.7H642c-10.2 0-19.9 4.9-25.9 13.3L459 584.3l-71.2-98.8c-6-8.3-15.6-13.3-25.9-13.3H315c-6.5 0-10.3 7.4-6.5 12.7l124.6 172.8z",
    "M880 112H144c-17.7 0-32 14.3-32 32v736c0 17.7 14.3 32 32 32h736c17.7 0 32-14.3 32-32V144c0-17.7-14.3-32-32-32zm-40 728H184V184h656v656z"
  ]
);

const CheckSquareIcon = iconComponent(checkSquareIcon);

function buildSections(volumes, chapters) {
  const buckets = new Map();
  const order = [];
  for (const volume of volumes) {
    buckets.set(volume.id, { key: volume.id, title: volume.title, volume, items: [] });
    order.push(volume.id);
  }

  const loose = [];
  for (const chapter of chapters) {
    const bucket = chapter.volume_id ? buckets.get(chapter.volume_id) : undefined;
    if (bucket) {
      bucket.items.push(chapter);
    } else {
      loose.push(chapter);
    }
  }

  const sections = order.map(id => buckets.get(id)).filter(section => section.items.length);
  for (let index = 0; index < loose.length; index += TOC_CHUNK) {
    const items = loose.slice(index, index + TOC_CHUNK);
    const first = items[0];
    const last = items[items.length - 1];
    sections.push({
      key: `range-${first.serial}`,
      title: first.serial === last.serial ? `Chapter ${first.serial}` : `Chapters ${first.serial}–${last.serial}`,
      items,
      range: true
    });
  }
  return sections;
}

// Available means the content file is on disk; done without content is a
// chapter the crawler gave up on. A pending chapter shows nothing, because the
// download button beside it already says so.
const STATUS = {
  done: { Icon: FileDoneIcon, color: "#49aa19", title: "Chapter is available" },
  failed: { Icon: FailedIcon, color: "#ff7875", title: "Download failed" }
};

const TocHeaderActions = ({ novelId, continueTarget, language }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [message, holder] = App.useMessage();
  const selectionActive = useSelector(selection.select.active);
  const volumeIds = useSelector(selection.select.volumeIds);
  const chapterIds = useSelector(selection.select.chapterIds);
  const [loading, setLoading] = React.useState(false);
  const selected = volumeIds.length + chapterIds.length;

  const download = async () => {
    if (!volumeIds.length && !chapterIds.length) {
      return;
    }
    try {
      setLoading(true);
      const jobs = [];
      if (volumeIds.length) {
        const { data } = await api.post("/api/job/create/fetch-volumes", { volumes: volumeIds });
        jobs.push(data);
      }
      if (chapterIds.length) {
        const { data } = await api.post("/api/job/create/fetch-chapters", { chapters: chapterIds });
        jobs.push(data);
      }
      dispatch(selection.action.clear());
      if (jobs.length === 1) {
        navigate(`/job/${jobs[0].id}`);
      } else {
        navigate("/requests");
      }
    } catch (error) {
      message.error(errorText(error));
    } finally {
      setLoading(false);
    }
  };

  return jsx(React.Fragment, {
    children: [
      holder,
      continueTarget?.chapter_id && jsx(Button, {
        type: "primary",
        shape: "round",
        icon: jsx(ContinueIcon, {}),
        onClick: () => navigate(`/read/${continueTarget.chapter_id}${language ? `/${language}` : ""}`),
        children: continueTarget.has_history ? "Continue Reading" : "Start Reading"
      }),
      selectionActive
        ? jsx(React.Fragment, {
            children: [
              jsx(Button, {
                shape: "round",
                icon: jsx(CheckSquareIcon, {}),
                loading,
                disabled: selected === 0,
                onClick: download,
                children: ["Download", selected > 0 ? ` (${selected})` : ""]
              }),
              jsx(Button, {
                shape: "round",
                onClick: () => dispatch(selection.action.clear()),
                children: "Cancel"
              })
            ]
          })
        : jsx(Button, {
            shape: "round",
            icon: jsx(CheckSquareIcon, {}),
            onClick: () => dispatch(selection.action.enter(novelId)),
            children: "Select"
          })
    ]
  });
};

const ColumnPicker = ({ preference, choose }) => jsx(Flex, {
  align: "center",
  gap: 2,
  children: [
    jsx(Typography.Text, { type: "secondary", style: { fontSize: 12 }, children: "Columns" }),
    [0, 1, 2, 3, 4].map(value => jsx(Button, {
      key: value,
      size: "small",
      type: preference === value ? "primary" : "text",
      onClick: () => choose(value),
      children: value || "Auto"
    }))
  ]
});

const V = ({ novelId, continueTarget, currentChapter, language, inner }) => {
  const [message, holder] = App.useMessage();
  const [loading, setLoading] = React.useState(true);
  const [toc, setToc] = React.useState(null);
  const [history, setHistory] = React.useState({});
  const [collapsed, setCollapsed] = React.useState(() => readCollapsed(novelId) ?? new Set());
  const [queuing, setQueuing] = React.useState(null);
  const [ready, setReady] = React.useState(false);
  const jumped = React.useRef(false);
  const gridRef = React.useRef(null);
  const narrow = useMediaQuery(NARROW_QUERY);
  const { preference, choose } = useTocColumns(gridRef, !loading && (toc?.chapters?.length || 0) > 0);
  const selectionActive = useSelector(selection.select.active);
  const selectedVolumes = useSelector(selection.select.volumeIds);
  const selectedChapters = useSelector(selection.select.chapterIds);
  const dispatch = useDispatch();

  // The reader passes the chapter being read as `{ id, volumeId, serial }`; the
  // novel page passes the read-history target. Either one marks the row and
  // decides which volume opens on a first visit.
  const currentId = React.useMemo(() => {
    const direct = typeof currentChapter === "string" ? currentChapter : currentChapter?.id;
    return direct || continueTarget?.chapter_id || null;
  }, [currentChapter, continueTarget]);

  const toggleSection = React.useCallback(
    key => {
      setCollapsed(previous => {
        const next = new Set(previous);
        if (next.has(key)) {
          next.delete(key);
        } else {
          next.add(key);
        }
        writeCollapsed(novelId, next);
        return next;
      });
    },
    [novelId]
  );

  React.useEffect(() => {
    let cancelled = false;
    // Selection belongs to one novel: drop it when the reader moves to another.
    dispatch(selection.action.ensureNovel(novelId));
    jumped.current = false;
    setReady(false);
    setCollapsed(readCollapsed(novelId) ?? new Set());
    setLoading(true);
    Promise.all([
      api.get(`/api/novel/${novelId}/toc`, { params: language ? { language } : undefined }),
      api.get("/api/read-history/by-novel", { params: { novel_id: novelId } })
    ])
      .then(([tocResponse, historyResponse]) => {
        if (cancelled) {
          return;
        }
        setToc(tocResponse.data);
        setHistory(historyResponse.data || {});
      })
      .catch(error => {
        if (!cancelled) {
          message.error(errorText(error));
          setToc({ volumes: [], chapters: [] });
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
  }, [novelId, language, message, dispatch]);

  const sections = React.useMemo(
    () => buildSections(toc?.volumes || [], toc?.chapters || []),
    [toc]
  );

  // A first visit folds everything except the volume holding the current chapter.
  // An explicit empty set from storage is respected, so "expand all" sticks.
  React.useEffect(() => {
    if (ready || loading || !sections.length) {
      return;
    }
    const stored = readCollapsed(novelId);
    if (stored) {
      setCollapsed(stored);
      setReady(true);
      return;
    }
    const active = sections.find(section => section.items.some(chapter => chapter.id === currentId));
    const next = new Set(
      sections.filter(section => section.key !== active?.key).map(section => section.key)
    );
    writeCollapsed(novelId, next);
    setCollapsed(next);
    setReady(true);
  }, [ready, sections, loading, novelId, currentId]);

  // Newest first, by chapter number rather than array order.
  const latest = React.useMemo(
    () => (toc?.chapters || []).slice().sort((a, b) => b.serial - a.serial).slice(0, LATEST_COUNT),
    [toc]
  );

  const latestSection = React.useMemo(
    () => ({ key: "latest", title: "Latest Release", items: latest }),
    [latest]
  );

  // Open the volume being read, then bring the row into view.
  React.useEffect(() => {
    if (jumped.current || !ready || loading || !currentId) {
      return;
    }
    const owner = sections.find(section => section.items.some(chapter => chapter.id === currentId));
    if (!owner) {
      jumped.current = true;
      return;
    }
    if (collapsed.has(owner.key)) {
      toggleSection(owner.key);
      return;
    }
    jumped.current = true;
    const element = document.querySelector(`[data-chapter-id="${currentId}"]`);
    if (element) {
      element.scrollIntoView({ block: "center" });
    }
  }, [ready, loading, currentId, sections, collapsed, toggleSection]);

  const toggleVolume = volumeId => dispatch(selection.action.toggleVolume(volumeId));

  const queueChapter = async chapter => {
    try {
      await api.post("/api/job/create/fetch-chapters", { chapters: [chapter.id] });
      message.success(`Queued chapter ${chapter.serial}`);
    } catch (error) {
      message.error(errorText(error));
    }
  };

  const queueRemaining = async (section, event) => {
    event.stopPropagation();
    const ids = section.items.filter(chapter => !chapter.is_available).map(chapter => chapter.id);
    if (!ids.length) {
      return;
    }
    setQueuing(section.key);
    try {
      await api.post("/api/job/create/fetch-chapters", { chapters: ids });
      message.success(`Queued ${ids.length} chapter${ids.length === 1 ? "" : "s"}`);
    } catch (error) {
      message.error(errorText(error));
    } finally {
      setQueuing(null);
    }
  };

  const renderRow = chapter => {
    const badge = chapter.is_available ? STATUS.done : chapter.is_done ? STATUS.failed : null;
    const read = !!history[chapter.id];
    const longTitle = (chapter.title || "").length > LONG_TITLE;
    const href = `/read/${chapter.id}${language ? `/${language}` : ""}`;
    return jsx("div", {
      key: chapter.id,
      className: "toc-row",
      "data-chapter-id": chapter.id,
      title: chapter.title,
      onClick: selectionActive ? () => dispatch(selection.action.toggleChapter(chapter.id)) : undefined,
      style: {
        cursor: selectionActive ? "pointer" : undefined,
        background: chapter.id === currentId ? "rgba(169, 209, 52, 0.12)" : undefined
      },
      children: [
        selectionActive
          ? jsx(Checkbox, {
              checked: selectedChapters.includes(chapter.id),
              onClick: event => event.stopPropagation(),
              onChange: () => dispatch(selection.action.toggleChapter(chapter.id))
            })
          : null,
        jsx("span", {
          className: read ? "toc-serial toc-serial-read" : "toc-serial",
          children: chapter.serial
        }),
        longTitle
          ? null
          : jsx("span", {
              className: "toc-title",
              children: jsx(Link, { to: href, title: chapter.title, children: chapter.title })
            }),
        chapter.updated_at
          ? jsx("span", {
              className: "toc-time",
              title: new Date(chapter.updated_at * 1000).toLocaleString(),
              children: formatAgo(chapter.updated_at)
            })
          : null,
        jsx("span", {
          className: "toc-row-actions",
          children: [
            badge && jsx("span", {
              title: badge.title,
              style: { display: "inline-flex", color: badge.color },
              children: jsx(badge.Icon, { style: { fontSize: 14 } })
            }),
            !chapter.is_available
              ? jsx("span", {
                  role: "button",
                  title: chapter.is_done ? "Retry download" : "Download this chapter",
                  onClick: event => {
                    event.preventDefault();
                    event.stopPropagation();
                    queueChapter(chapter);
                  },
                  style: { cursor: "pointer", color: "#1677ff", display: "inline-flex" },
                  children: jsx(DownloadIcon, { style: { fontSize: 14 } })
                })
              : null,
            chapter.url
              ? jsx("a", {
                  href: chapter.url,
                  target: "_blank",
                  rel: "nofollow noreferrer noopener",
                  title: "Open the source page",
                  style: { display: "inline-flex", color: "#69b1ff" },
                  onClick: event => event.stopPropagation(),
                  children: jsx(ExportIcon, { style: { fontSize: 14 } })
                })
              : null
          ]
        })
      ]
    });
  };

  const renderGrid = (items, singleColumn) => jsx("div", {
    style: {
      display: "grid",
      // A forced single column on phones keeps tap targets and titles usable.
      gridTemplateColumns: singleColumn || narrow
        ? "minmax(0, 1fr)"
        : preference
          ? `repeat(${preference}, minmax(0, 1fr))`
          : "repeat(auto-fill, minmax(240px, 1fr))"
    },
    children: items.map(renderRow)
  });

  const renderHeader = section => {
    const folded = collapsed.has(section.key);
    const meta = section.volume?.updated_at ? `• ${formatAgo(section.volume.updated_at)}` : "";
    const missing = section.items.filter(chapter => !chapter.is_available).length;
    return jsx("div", {
      role: "button",
      tabIndex: 0,
      "aria-expanded": !folded,
      className: "toc-panel-header",
      onClick: () => toggleSection(section.key),
      onKeyDown: event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggleSection(section.key);
        }
      },
      children: [
        jsx("span", {
          "aria-hidden": true,
          className: folded ? "toc-chevron" : "toc-chevron toc-chevron-open",
          children: jsx(ChevronIcon, {})
        }),
        jsx("span", {
          className: styles.rowLabel,
          style: { minWidth: 0 },
          children: [
            jsx("span", {
              style: { textTransform: "capitalize", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
              children: section.title
            }),
            meta
              ? jsx("span", {
                  className: styles.rowMeta,
                  title: section.volume?.updated_at
                    ? new Date(section.volume.updated_at * 1000).toLocaleString()
                    : undefined,
                  children: meta
                })
              : null
          ]
        }),
        jsx("span", {
          className: "toc-panel-extra",
          children: [
            selectionActive && section.volume && !section.range && jsx(Checkbox, {
              checked: selectedVolumes.includes(section.volume.id),
              onClick: event => event.stopPropagation(),
              onChange: () => toggleVolume(section.volume.id)
            }),
            jsx("span", {
              style: { fontSize: 12, color: "#8c8c8c", whiteSpace: "nowrap" },
              children: missing
                ? `${Intl.NumberFormat("en").format(section.items.length)} chapters · ${Intl.NumberFormat("en").format(missing)} missing`
                : `${Intl.NumberFormat("en").format(section.items.length)} chapters`
            }),
            missing > 0 && jsx(Button, {
              size: "small",
              loading: queuing === section.key,
              onClick: event => queueRemaining(section, event),
              children: "Download remaining"
            }),
            section.volume && jsx(Link, {
              to: `/volume/${section.volume.id}${language ? `/${language}` : ""}`,
              onClick: event => event.stopPropagation(),
              children: jsx(Button, { type: "link", size: "small", style: { padding: 0 }, children: "Details" })
            })
          ]
        })
      ]
    });
  };

  const panels = latest.length ? [latestSection].concat(sections) : sections;
  const total = toc?.chapters?.length || 0;
  // Range-titled groups are not volumes the source published, so they are not
  // counted in the subtitle.
  const volumeCount = (toc?.volumes || []).filter(volume => !RANGE_TITLE.test(volume.title || "")).length;
  const subtitle = loading
    ? "Loading..."
    : `${Intl.NumberFormat("en").format(total)} chapters${volumeCount ? ` across ${volumeCount} volume${volumeCount === 1 ? "" : "s"}` : ""}`;

  const allFolded = sections.length > 0 && sections.every(section => collapsed.has(section.key));

  const toggleAll = () => {
    const next = allFolded ? new Set() : new Set(sections.map(section => section.key));
    writeCollapsed(novelId, next);
    setCollapsed(next);
  };

  const body = loading
    ? jsx(Flex, {
        align: "center",
        justify: "center",
        children: jsx(Spin, { size: "large", style: { margin: "50px 0" } })
      })
    : !total
      ? jsx(Typography.Text, { type: "secondary", children: "No chapters yet" })
      : jsx("div", {
          ref: gridRef,
          children: panels.map(section => jsx("div", {
            key: section.key,
            className: "toc-panel",
            children: [
              renderHeader(section),
              collapsed.has(section.key) ? null : jsx("div", {
                className: "toc-panel-body",
                // The newest chapters read as a short list, one per line.
                children: renderGrid(section.items, section.key === "latest")
              })
            ]
          }))
        });

  const tools = jsx(Flex, {
    align: "center",
    gap: 8,
    wrap: "wrap",
    children: [
      jsx(ColumnPicker, { preference, choose }),
      jsx(Button, {
        size: "small",
        onClick: toggleAll,
        children: allFolded ? "Expand all" : "Collapse all"
      }),
      jsx(TocHeaderActions, { novelId, continueTarget, language })
    ]
  });

  // The reader already titles its drawer, so it gets the controls and the list
  // without a second "Table of Contents" heading.
  if (inner) {
    return jsx(React.Fragment, {
      children: [
        holder,
        jsx(Flex, { justify: "flex-end", style: { padding: "10px 10px 0" }, children: tools }),
        jsx("div", { style: { padding: 10 }, children: body })
      ]
    });
  }

  return jsx(SectionCard, {
    sticky: true,
    className: "toc-section",
    icon: jsx(UnorderedListIcon, {}),
    title: "Table of Contents",
    subtitle,
    bodyStyle: { padding: 10 },
    extra: tools,
    children: [holder, body]
  });
};

export { V };
