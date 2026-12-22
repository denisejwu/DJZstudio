import { existsSync, readFileSync } from "node:fs";

// The width and height of a PNG or JPEG in the project, read from the file's header.
// Returns null if the file is missing or another kind of image.
function imageSize(src){
    let bytes;
    try {
        bytes = readFileSync(String(src).replace(/^\//, ""));
    } catch {
        return null;
    }
    if (bytes.toString("ascii", 1, 4) === "PNG"){
        return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
    }
    if (bytes[0] === 0xFF && bytes[1] === 0xD8){
        let i = 2;
        while (i + 9 < bytes.length){
            if (bytes[i] !== 0xFF || bytes[i + 1] === 0xFF){
                i++;
                continue;
            }
            const marker = bytes[i + 1];
            // A "start of frame" segment holds the size (every C0 to CF marker except C4, C8 and CC)
            if (marker >= 0xC0 && marker <= 0xCF && ![0xC4, 0xC8, 0xCC].includes(marker)){
                return { width: bytes.readUInt16BE(i + 7), height: bytes.readUInt16BE(i + 5) };
            }
            i += 2 + bytes.readUInt16BE(i + 2);
        }
    }
    return null;
}

export default function (eleventyConfig){
    eleventyConfig.addPassthroughCopy("*.css");
    eleventyConfig.addPassthroughCopy("theme.js");
    eleventyConfig.addPassthroughCopy("form.js");
    eleventyConfig.addPassthroughCopy("images");
    eleventyConfig.addPassthroughCopy("repo-panel.js");
    eleventyConfig.addPassthroughCopy("explore.js");
    eleventyConfig.addPassthroughCopy("home.js");
    eleventyConfig.addPassthroughCopy("work.js");

    // Playable builds of my projects (like SuperBlast, built from its own repo with npm run build:web).
    // They're finished files, so they're copied as they are, never read as templates.
    eleventyConfig.addPassthroughCopy("play");
    eleventyConfig.ignores.add("play/**");

    // "2026-12-16" -> "Dec 16, 2026". UTC so the day never shifts with the build machine's time zone.
    eleventyConfig.addFilter("readableDate", function (isoDate){
        return new Date(isoDate + "T00:00:00Z").toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
            timeZone: "UTC"
        });
    });

    // Films for the strip: every film unless it says "featured": false
    eleventyConfig.addFilter("featuredOnly", function (items){
        return (items || []).filter(item => item.featured !== false);
    });
    // Films for the "Other films" grid under the strip
    eleventyConfig.addFilter("notFeatured", function (items){
        return (items || []).filter(item => item.featured === false);
    });

    // Updates newest first, whatever order they were written in the data file.
    eleventyConfig.addFilter("newestFirst", function (updates){
        if (!Array.isArray(updates)){
            return [];
        }
        return [...updates].sort((a, b) => b.date.localeCompare(a.date));
    });

    // A case study's row of pictures, side by side (the "images" list in a story step or section).
    // Adds each picture's size and shape, so the row can show them all at the same height (project.css).
    // "mixed" means the shapes are very different (like a tall phone screen beside a short, wide one):
    // matching heights would blow the wide one up, so that row shows them at the same width instead.
    eleventyConfig.addFilter("pictureRow", function (images){
        const shots = (images || []).map(shot => {
            const size = imageSize(shot.src);
            return { ...shot, ...(size || {}), ratio: size ? +(size.width / size.height).toFixed(4) : 0.75 };
        });
        const ratios = shots.map(shot => shot.ratio);
        return {
            shots,
            total: +ratios.reduce((sum, ratio) => sum + ratio, 0).toFixed(4),
            mixed: ratios.length > 1 && Math.max(...ratios) / Math.min(...ratios) > 1.6
        };
    });
    eleventyConfig.addFilter("imageSize", imageSize);

    // A gallery photo's light preview: "photo.jpg" -> "photo-800.jpg", 800 pixels wide, if that file exists.
    // The grids show the preview, and the enlarged view still opens the full photo, so pages load faster.
    // A new photo without a preview just uses the full photo.
    eleventyConfig.addFilter("preview", function(src){
        const preview = String(src).replace(/\.(jpe?g)$/i, "-800.$1");
        return preview !== src && existsSync(preview.replace(/^\//, "")) ? preview : src;
    });

    // The pictures the Home polaroid cycles through when you click the camera sticker:
    // the first picture (my headshot), then every photo in the gallery, in order.
    // Each photo's polaroid caption is its "polaroid" text if it has one, otherwise its first filter's name.
    eleventyConfig.addFilter("polaroidPhotos", function (photography, first){
        const filterTitles = {};
        for (const filter of photography.filters || []){
            filterTitles[filter.slug] = filter.title;
        }
        const photos = (photography.photos || []).map(photo => ({
            src: photo.src,
            alt: photo.alt,
            caption: photo.polaroid || (filterTitles[(photo.tags || [])[0]] || "a photo I took").toLowerCase()
        }));
        return [first, ...photos];
    });
}
