export default function (eleventyConfig){
    eleventyConfig.addPassthroughCopy("*.css");
    eleventyConfig.addPassthroughCopy("theme.js");
    eleventyConfig.addPassthroughCopy("form.js");
    eleventyConfig.addPassthroughCopy("images");
    eleventyConfig.addPassthroughCopy("repo-panel.js");
    eleventyConfig.addPassthroughCopy("explore.js");
    eleventyConfig.addPassthroughCopy("home.js");
    eleventyConfig.addPassthroughCopy("work.js");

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
}
