(async () => {
  const allVerses = [];
  try {
    console.log("Fetching all 700 verses from BhagavadGita.io API...");
    
    for (let chapter = 1; chapter <= 18; chapter++) {
      try {
        const url = `https://api.bhagavadgita.io/v2/chapters/${chapter}/verses/`;
        const response = await fetch(url, { 
          headers: { 'Accept': 'application/json' },
          timeout: 30000
        });
        
        if (response.ok) {
          const verses = await response.json();
          console.log(`Chapter ${chapter}: ${Array.isArray(verses) ? verses.length : 0} verses`);
          
          if (Array.isArray(verses)) {
            verses.forEach(v => {
              const translations = {};
              if (v.translations && Array.isArray(v.translations)) {
                v.translations.forEach(t => {
                  const lang = (t.language || "").toLowerCase();
                  if (lang.includes("english")) translations.en = t.description || "";
                  else if (lang.includes("hindi")) translations.hi = t.description || "";
                  else if (lang.includes("tamil")) translations.ta = t.description || "";
                  else if (lang.includes("telugu")) translations.te = t.description || "";
                  else if (lang.includes("bengali")) translations.bn = t.description || "";
                  else if (lang.includes("french")) translations.fr = t.description || "";
                  else if (lang.includes("spanish")) translations.es = t.description || "";
                  else if (lang.includes("german")) translations.de = t.description || "";
                  else if (lang.includes("kannada")) translations.kn = t.description || "";
                });
              }
              
              allVerses.push({
                id: allVerses.length + 1,
                chapter: v.chapter_number,
                verse: v.verse_number,
                sanskrit: v.text || "",
                transliteration: v.transliteration || "",
                word_meanings: v.word_meanings || "",
                translations: {
                  en: translations.en || "",
                  hi: translations.hi || "",
                  ta: translations.ta || "",
                  te: translations.te || "",
                  bn: translations.bn || "",
                  fr: translations.fr || "",
                  es: translations.es || "",
                  de: translations.de || "",
                  kn: translations.kn || ""
                },
                theme: getTheme(v.chapter_number)
              });
            });
          }
        } else {
          console.log(`Chapter ${chapter}: Failed with status ${response.status}`);
        }
      } catch (e) {
        console.error(`Chapter ${chapter} error:`, e.message);
      }
    }
    
    console.log(`Total verses collected: ${allVerses.length}`);
    console.log(JSON.stringify({ verses: allVerses }, null, 2));
  } catch (error) {
    console.error("Error:", error.message);
  }
  
  function getTheme(chapter) {
    const themeMap = {
      1: "Introduction",
      2: "Sankhya Yoga",
      3: "Karma Yoga",
      4: "Jnana Yoga",
      5: "Sannyasa Yoga",
      6: "Dhyana Yoga",
      7: "Jnana-Vijnana Yoga",
      8: "Aksara Brahma Yoga",
      9: "Raja Guhya Yoga",
      10: "Vibhuti Yoga",
      11: "Vishvarupa Darsana Yoga",
      12: "Bhakti Yoga",
      13: "Ksetra-Ksetrajnya Yoga",
      14: "Gunatraya Yoga",
      15: "Purusottama Yoga",
      16: "Deva Asura Sampad Yoga",
      17: "Shraddhatraya Yoga",
      18: "Moksha Yoga"
    };
    return themeMap[chapter] || "Bhagavad Gita";
  }
})();
