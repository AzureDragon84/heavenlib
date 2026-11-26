"""Seed the library with TOC fixtures: a multi-volume novel, its slug twin, and a volume-less novel."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "lightnovel-crawler"))

import sqlmodel as sq

from lncrawl.context import ctx
from lncrawl.dao import Chapter, Novel, Volume
from lncrawl.services import slugs


def make_novel(title, authors, url, volumes=0, chapters=0, prefix="Chapter"):
    novel = Novel(
        domain="fixture.local",
        url=url,
        title=title,
        authors=authors,
        synopsis="Fixture novel for the TOC checks.",
        tags=["fixture"],
    )
    with ctx.db.session() as sess:
        sess.add(novel)
        sess.commit()
        sess.refresh(novel)

    rows = []
    vol_ids = []
    with ctx.db.session() as sess:
        for serial in range(1, volumes + 1):
            volume = Volume(novel_id=novel.id, serial=serial, title=f"Volume {serial}: Arc {serial}")
            sess.add(volume)
            sess.commit()
            sess.refresh(volume)
            vol_ids.append(volume.id)

        per_volume = max(1, chapters // max(1, volumes)) if volumes else chapters
        for serial in range(1, chapters + 1):
            volume_id = None
            if vol_ids:
                volume_id = vol_ids[min(len(vol_ids) - 1, (serial - 1) // per_volume)]
            rows.append(
                Chapter(
                    novel_id=novel.id,
                    serial=serial,
                    volume_id=volume_id,
                    url=f"{url}/chapter-{serial}",
                    title=f"{prefix} {serial}: The Fixture of Doom and a Fairly Long Title to Truncate",
                )
            )
        sess.add_all(rows)

        novel.chapter_count = chapters
        novel.volume_count = len(vol_ids)
        sess.add(novel)
        sess.commit()

    # A few downloaded chapters, so availability and the download affordance differ.
    folder = ctx.files.resolve(f"novels/{novel.id}/chapters")
    folder.mkdir(parents=True, exist_ok=True)
    for serial in (1, 2, 3, 250):
        (folder / f"{serial:06}.zst").write_bytes(b"\x28\xb5\x2f\xfd" + b"fixture")

    slug = slugs.ensure(novel)
    return novel, slug


def main():
    with ctx.db.session() as sess:
        sess.exec(sq.delete(Chapter).where(sq.col(Chapter.novel_id).in_(sq.select(Novel.id))))
        sess.exec(sq.delete(Volume).where(sq.col(Volume.novel_id).in_(sq.select(Novel.id))))
        sess.exec(sq.delete(Novel))
        sess.commit()

    first, slug1 = make_novel("Shadow Slave", "Guiltythree", "https://fixture.local/shadow-slave", 9, 2250)
    second, slug2 = make_novel("Shadow Slave", "Guiltythree", "https://fixture.local/shadow-slave-2", 2, 120)
    third, slug3 = make_novel("系统在搞什么", None, "https://fixture.local/xi-tong", 0, 250, prefix="第")
    fourth, slug4 = make_novel("The Only Novel", "Unknown", "https://fixture.local/only", 0, 1, prefix="Solo")

    for novel, slug in ((first, slug1), (second, slug2), (third, slug3), (fourth, slug4)):
        print(f"{novel.id}  {slug:45} {novel.title!r} / {novel.authors!r}")


if __name__ == "__main__":
    main()
