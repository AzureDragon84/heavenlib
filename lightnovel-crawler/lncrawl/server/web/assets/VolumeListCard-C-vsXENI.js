import { r as React, k as useNavigate, j as jsxRuntime, L as Link } from "./vendor-react-DIn3f8FS.js";
import { S as SectionCard } from "./SectionCard-CsYoAfVs.js";
import { B as ContinueIcon, C as config, D as selection, c as api, f as formatAgo, s as errorText } from "./index-CB_ymHI8.js";
import { u as useDispatch, j as useSelector } from "./vendor-redux-C7l8XcTz.js";
import { I as IconBase, F as Flex, T as Typography, s as App, u as Spin, B as Button, a9 as Checkbox, t as antdTheme } from "./vendor-antd-fitava7F.js";
import { c as ChapterCell, h as useTocColumns } from "./VolumeDetailsCard-DBJ33zeS.js";
import { R as UnorderedListIcon } from "./UnorderedListOutlined-BT61LTg5.js";

const jsx = jsxRuntime.jsx;

// A source that publishes no volumes still needs a table of contents, so its
// chapters are grouped into readable ranges instead of a fake "Volume 1".
const TOC_CHUNK = 100;
const HEADER_HEIGHT = 40;
const ROW_HEIGHT = 40;

const checkSquareIcon = {
  icon: {
    tag: "svg",
    attrs: {
      viewBox: "64 64 896 896",
      focusable: "false"
    },
    children: [{
      tag: "path",
      attrs: {
        d: "M433.1 657.7a31.8 31.8 0 0051.7 0l210.6-292c3.8-5.3 0-12.7-6.5-12.7H642c-10.2 0-19.9 4.9-25.9 13.3L459 584.3l-71.2-98.8c-6-8.3-15.6-13.3-25.9-13.3H315c-6.5 0-10.3 7.4-6.5 12.7l124.6 172.8z"
      }
    }, {
      tag: "path",
      attrs: {
        d: "M880 112H144c-17.7 0-32 14.3-32 32v736c0 17.7 14.3 32 32 32h736c17.7 0 32-14.3 32-32V144c0-17.7-14.3-32-32-32zm-40 728H184V184h656v656z"
      }
    }]
  },
  name: "check-square",
  theme: "outlined"
};

const CheckSquareIcon = React.forwardRef((props, ref) =>
  React.createElement(IconBase, { ...props, ref, icon: checkSquareIcon })
);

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
  gap: 4,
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

const V = ({ novelId, continueTarget, language }) => {
  const [message, holder] = App.useMessage();
  const { token } = antdTheme.useToken();
  const [loading, setLoading] = React.useState(true);
  const [toc, setToc] = React.useState(null);
  const [history, setHistory] = React.useState({});
  const [viewport, setViewport] = React.useState({ top: 0, height: 600 });
  const scroller = React.useRef(null);
  const frame = React.useRef(0);
  const jumped = React.useRef(false);
  const { cols, preference, choose } = useTocColumns(scroller, !loading && (toc?.chapters?.length || 0) > 0);
  const latestCount = useSelector(config.select.latestReleaseCount) ?? 5;
  const selectionActive = useSelector(selection.select.active);
  const selectedVolumes = useSelector(selection.select.volumeIds);
  const selectedChapters = useSelector(selection.select.chapterIds);
  const dispatch = useDispatch();

  React.useEffect(() => {
    let cancelled = false;
    // Selection belongs to one novel: drop it when the reader moves to another.
    dispatch(selection.action.ensureNovel(novelId));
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

  const latest = React.useMemo(
    () => (toc?.chapters || []).slice().sort((a, b) => b.serial - a.serial).slice(0, latestCount),
    [toc, latestCount]
  );

  const blocks = React.useMemo(() => {
    const out = [];
    for (const section of sections) {
      out.push({ type: "header", key: `header:${section.key}`, section });
      for (let index = 0; index < section.items.length; index += cols) {
        out.push({
          type: "row",
          key: `row:${section.key}:${index}`,
          items: section.items.slice(index, index + cols)
        });
      }
    }
    return out;
  }, [sections, cols]);

  const layout = React.useMemo(() => {
    const offsets = new Array(blocks.length);
    let total = 0;
    for (let index = 0; index < blocks.length; index++) {
      offsets[index] = total;
      total += blocks[index].type === "header" ? HEADER_HEIGHT : ROW_HEIGHT;
    }
    return { offsets, total };
  }, [blocks]);

  const onScroll = React.useCallback(() => {
    if (frame.current) {
      return;
    }
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const element = scroller.current;
      if (!element) {
        return;
      }
      setViewport({ top: element.scrollTop, height: element.clientHeight || 600 });
    });
  }, []);

  React.useEffect(() => {
    const element = scroller.current;
    if (element) {
      setViewport({ top: element.scrollTop, height: element.clientHeight || 600 });
    }
  }, [loading, blocks.length]);

  React.useEffect(() => {
    if (jumped.current || loading || !blocks.length) {
      return;
    }
    jumped.current = true;
    const target = continueTarget?.chapter_id;
    if (!target) {
      return;
    }
    const index = blocks.findIndex(
      block => block.type === "row" && block.items.some(chapter => chapter.id === target)
    );
    const element = scroller.current;
    if (index >= 0 && element) {
      element.scrollTop = Math.max(0, layout.offsets[index] - HEADER_HEIGHT);
      onScroll();
    }
  }, [blocks, layout, loading, continueTarget, onScroll]);

  const visible = React.useMemo(() => {
    const { height } = viewport;
    const top = viewport.top;
    const offsets = layout.offsets;
    let start = 0;
    while (
      start < blocks.length &&
      offsets[start] + (blocks[start].type === "header" ? HEADER_HEIGHT : ROW_HEIGHT) < top - 200
    ) {
      start++;
    }
    let end = start;
    while (end < blocks.length && offsets[end] < top + height + 200) {
      end++;
    }
    return { start, end: Math.min(blocks.length, Math.max(end, start + 1)) };
  }, [blocks, layout, viewport]);

  // The sticky bar names the section being read. It stays hidden while that
  // section's own header is still on screen, or the header shows up twice.
  const activeSection = React.useMemo(() => {
    let active = null;
    let offset = 0;
    const top = viewport.top;
    for (let index = 0; index < blocks.length; index++) {
      if (layout.offsets[index] > top + 1) {
        break;
      }
      if (blocks[index].type === "header") {
        active = blocks[index].section;
        offset = layout.offsets[index];
      }
    }
    if (!active) {
      return { section: sections.length ? sections[0] : null, visible: false };
    }
    return { section: active, visible: top > offset + HEADER_HEIGHT };
  }, [blocks, layout, sections, viewport.top]);

  const toggleVolume = volumeId => dispatch(selection.action.toggleVolume(volumeId));

  const queueDownload = async chapter => {
    try {
      await api.post("/api/job/create/fetch-chapters", { chapters: [chapter.id] });
      message.success(`Queued chapter ${chapter.serial}`);
    } catch (error) {
      message.error(errorText(error));
    }
  };

  const renderHeader = section => jsx(Flex, {
    key: `header:${section.key}`,
    align: "center",
    gap: 8,
    style: {
      height: HEADER_HEIGHT,
      padding: "0 8px",
      background: token.colorFillQuaternary,
      borderRadius: 6,
      overflow: "hidden"
    },
    children: [
      selectionActive && !section.range && jsx(Checkbox, {
        checked: selectedVolumes.includes(section.volume.id),
        onClick: event => event.stopPropagation(),
        onChange: () => toggleVolume(section.volume.id)
      }),
      jsx(Typography.Text, {
        strong: true,
        style: { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
        children: section.title
      }),
      jsx(Typography.Text, {
        type: "secondary",
        style: { fontSize: 12, whiteSpace: "nowrap", flexShrink: 0 },
        children: `${Intl.NumberFormat("en").format(section.items.length)} chapters`
      }),
      section.volume && jsx(Link, {
        to: `/volume/${section.volume.id}${language ? `/${language}` : ""}`,
        style: { marginLeft: "auto", flexShrink: 0 },
        children: jsx(Button, { type: "link", size: "small", style: { padding: 0 }, children: "Details" })
      })
    ]
  });

  // Automatic mode is the spec's fluid grid; an explicit 1-4 choice keeps that
  // many columns even when they have to get narrow.
  const gridTemplate = preference
    ? `repeat(${cols}, minmax(0, 1fr))`
    : "repeat(auto-fill, minmax(240px, 1fr))";

  const renderRow = block => jsx("div", {
    key: block.key,
    style: {
      display: "grid",
      gridTemplateColumns: gridTemplate,
      columnGap: 6,
      height: ROW_HEIGHT
    },
    children: block.items.map(chapter => jsx(ChapterCell, {
      key: chapter.id,
      chapter,
      read: !!history[chapter.id],
      language,
      current: continueTarget?.chapter_id,
      selecting: selectionActive,
      selected: selectedChapters.includes(chapter.id),
      onToggle: item => dispatch(selection.action.toggleChapter(item.id)),
      onDownload: queueDownload
    }))
  });

  const total = toc?.chapters?.length || 0;
  const volumeCount = (toc?.volumes || []).length;
  const subtitle = loading
    ? "Loading..."
    : `${Intl.NumberFormat("en").format(total)} chapters${volumeCount ? ` across ${volumeCount} volume${volumeCount === 1 ? "" : "s"}` : ""}`;

  const body = loading
    ? jsx(Flex, {
        align: "center",
        justify: "center",
        children: jsx(Spin, { size: "large", style: { margin: "50px 0" } })
      })
    : !total
      ? jsx(Typography.Text, { type: "secondary", children: "No chapters yet" })
      : jsx(React.Fragment, {
          children: [
            latest.length > 0 && jsx("div", {
              style: { padding: "0 4px 10px" },
              children: [
                jsx(Flex, {
                  align: "center",
                  gap: 8,
                  children: [
                    jsx(Typography.Text, { strong: true, children: "Latest Release" }),
                    jsx(Typography.Text, {
                      type: "secondary",
                      style: { fontSize: 12 },
                      children: `Newest ${latest.length} chapter${latest.length === 1 ? "" : "s"}`
                    })
                  ]
                }),
                latest.map(chapter => jsx(Flex, {
                  key: chapter.id,
                  align: "center",
                  gap: 8,
                  style: { height: 32, minWidth: 0 },
                  children: [
                    jsx(Typography.Text, {
                      type: "secondary",
                      style: { width: 92, flexShrink: 0, fontSize: 12 },
                      children: `Chapter ${chapter.serial}`
                    }),
                    jsx(Link, {
                      to: `/read/${chapter.id}${language ? `/${language}` : ""}`,
                      title: chapter.title,
                      style: {
                        flex: 1,
                        minWidth: 0,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap"
                      },
                      children: chapter.title
                    }),
                    jsx(Typography.Text, {
                      type: "secondary",
                      style: { fontSize: 12, flexShrink: 0 },
                      children: formatAgo(chapter.updated_at)
                    })
                  ]
                }))
              ]
            }),
            jsx("div", {
              style: { position: "relative" },
              children: [
                activeSection.visible && activeSection.section
                  ? jsx("div", {
                      style: {
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        height: HEADER_HEIGHT,
                        zIndex: 3,
                        background: token.colorBgContainer
                      },
                      children: renderHeader(activeSection.section)
                    })
                  : null,
                jsx("div", {
                  ref: scroller,
                  onScroll,
                  style: { maxHeight: "70vh", overflowY: "auto" },
                  children: [
                    jsx("div", { style: { height: layout.offsets[visible.start] || 0 } }),
                    blocks.slice(visible.start, visible.end).map(block =>
                      block.type === "header" ? renderHeader(block.section) : renderRow(block)
                    ),
                    jsx("div", {
                      style: {
                        height: Math.max(
                          0,
                          layout.total - (layout.offsets[visible.end] || layout.total)
                        )
                      }
                    })
                  ]
                })
              ]
            })
          ]
        });

  return jsx(SectionCard, {
    sticky: true,
    icon: jsx(UnorderedListIcon, {}),
    title: "Table of Contents",
    subtitle,
    bodyStyle: { padding: 10 },
    extra: jsx(Flex, {
      align: "center",
      gap: 8,
      wrap: "wrap",
      children: [
        jsx(ColumnPicker, { preference, choose }),
        jsx(TocHeaderActions, { novelId, continueTarget, language })
      ]
    }),
    children: [holder, body]
  });
};

export { V };
