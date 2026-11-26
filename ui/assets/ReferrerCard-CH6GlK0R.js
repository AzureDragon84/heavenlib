import { r as s, j as o } from "./vendor-react-DIn3f8FS.js";
import { c } from "./index-CB_ymHI8.js";
import { U as f } from "./UserDetailsCard-DsPYY8Ti.js";
const p = ({
  referrerId: r
}) => {
  const [t, e] = s.useState();
  s.useEffect(() => {
    if (!r) {
      return;
    }
    (async () => {
      try {
        const {
          data: a
        } = await c.get(`/api/user/${r}`);
        e(a);
      } catch {
        e(undefined);
      }
    })();
  }, [r]);
  if (!r || !t) {
    return null;
  } else {
    return o.jsx(f, {
      user: t,
      title: "Referred By"
    });
  }
};
export { p as R };