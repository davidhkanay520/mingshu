/**
 * 名數 MingShu - 數字磁場八星分析核心邏輯
 * 參考來源：林滿圓老師數字易經
 */

// Pythagorean 九宮格字母轉數字規則
const LETTER_TO_NUMBER = {
  A: 1, J: 1, S: 1,
  B: 2, K: 2, T: 2,
  C: 3, L: 3, U: 3,
  D: 4, M: 4, V: 4,
  E: 5, N: 5, W: 5,
  F: 6, O: 6, X: 6,
  G: 7, P: 7, Y: 7,
  H: 8, Q: 8, Z: 8,
  I: 9, R: 9
};

// 八星對照表
const PAIR_TO_STAR = {
  // ===== 四吉星 =====

  // 生氣 (貴人、轉機、人緣)
  "14": "生氣", "41": "生氣",
  "67": "生氣", "76": "生氣",
  "39": "生氣", "93": "生氣",
  "28": "生氣", "82": "生氣",

  // 天醫 (財富、智慧、正桃花)
  "13": "天醫", "31": "天醫",
  "68": "天醫", "86": "天醫",
  "49": "天醫", "94": "天醫",
  "27": "天醫", "72": "天醫",

  // 延年 (領導力、決斷、責任)
  "19": "延年", "91": "延年",
  "78": "延年", "87": "延年",
  "34": "延年", "43": "延年",
  "26": "延年", "62": "延年",

  // 伏位 (等待、穩定、蓄勢待發)
  "11": "伏位", "22": "伏位",
  "33": "伏位", "44": "伏位",
  "55": "伏位",
  "66": "伏位", "77": "伏位",
  "88": "伏位", "99": "伏位",
  "00": "伏位",

  // ===== 四凶星 =====

  // 絕命 (波動大、極端、意外)
  "12": "絕命", "21": "絕命",
  "69": "絕命", "96": "絕命",
  "48": "絕命", "84": "絕命",
  "37": "絕命", "73": "絕命",

  // 五鬼 (多變、鬼才、不循正軌)
  "18": "五鬼", "81": "五鬼",
  "79": "五鬼", "97": "五鬼",
  "36": "五鬼", "63": "五鬼",
  "24": "五鬼", "42": "五鬼",

  // 六煞 (感情波動、人際複雜)
  "16": "六煞", "61": "六煞",
  "47": "六煞", "74": "六煞",
  "38": "六煞", "83": "六煞",
  "29": "六煞", "92": "六煞",

  // 禍害 (口舌是非、病痛)
  "17": "禍害", "71": "禍害",
  "89": "禍害", "98": "禍害",
  "46": "禍害", "64": "禍害",
  "23": "禍害", "32": "禍害"
};

// 星的分類
const STAR_CATEGORIES = {
  auspicious: ["生氣", "天醫", "延年", "伏位"],
  inauspicious: ["絕命", "五鬼", "六煞", "禍害"]
};

// 各星的詳細解釋
const STAR_MEANINGS = {
  "生氣": {
    type: "吉星",
    keywords: ["貴人", "轉機", "人緣"],
    description: "代表貴人、轉機及新生，個性隨緣、開朗、直率、純真",
    health: "腸胃",
    icon: "🌟"
  },
  "天醫": {
    type: "吉星",
    keywords: ["財富", "智慧", "正桃花"],
    description: "代表財富、與生俱來的智慧，天性單純、無私、博愛",
    health: "心臟、血壓、心血管",
    icon: "💰"
  },
  "延年": {
    type: "吉星",
    keywords: ["領導", "責任", "決斷"],
    description: "代表權力、領導力，獨立自主性強，能承受壓力",
    health: "肩頸、失眠",
    icon: "👑"
  },
  "伏位": {
    type: "吉星",
    keywords: ["等待", "穩定", "蓄勢待發"],
    description: "有耐心、責任心強、幽默風趣，但作風保守，蓄勢待發",
    health: "心臟",
    icon: "⏳"
  },
  "絕命": {
    type: "凶星",
    keywords: ["波動", "極端", "意外"],
    description: "起伏波動大、非富即貧，才華出眾但情緒不穩",
    health: "肝、腎、泌尿系統",
    icon: "⚡"
  },
  "五鬼": {
    type: "凶星",
    keywords: ["多變", "鬼才", "不循正軌"],
    description: "思維敏捷、反應快，但難以捉摸、命運變化大",
    health: "心臟、血壓、免疫系統",
    icon: "👻"
  },
  "六煞": {
    type: "凶星",
    keywords: ["感情", "人際", "桃花"],
    description: "善於交際但心思複雜、情緒多變，感情易波動",
    health: "皮膚、腸胃、抑鬱",
    icon: "💔"
  },
  "禍害": {
    type: "凶星",
    keywords: ["口舌", "是非", "病痛"],
    description: "口才好、能言善辯，但易口舌是非、脾氣差",
    health: "呼吸系統、免疫力",
    icon: "🗣️"
  }
};

// 化解規則
const REMEDY_RULES = {
  "伏位": "增加 生氣+天醫+延年 能夠啟動伏位的能量",
  "天醫": "增加 生氣+延年 讓它好上加好",
  "生氣": "增加 延年+天醫 是完美的最佳組合",
  "延年": "增加 生氣+天醫 是最有力量的組合",
  "六煞": "增加 延年 才能壓制負面能量",
  "絕命": "增加 天醫 才能破解負面能量",
  "禍害": "增加 生氣+延年 或 生氣+伏位 化解",
  "五鬼": "必須同時具有 生氣+天醫+延年（順序不可錯！）才能化解"
};

/**
 * 清理名字，只保留 A-Z
 */
function normalizeName(name, keepSpaces = false) {
  const upper = name.toUpperCase();
  if (keepSpaces) {
    return upper.replace(/[^A-Z ]/g, '');
  }
  return upper.replace(/[^A-Z]/g, '');
}

/**
 * 字母陣列轉數字陣列
 */
function lettersToNumbers(letters) {
  return letters.map(letter => LETTER_TO_NUMBER[letter] || 0);
}

/**
 * 處理 0 和 5 的特殊規則
 * 這是數字易經的核心規則之一
 */
function preprocessNumbers(numbers) {
  if (numbers.length === 0) return [];
  if (numbers.length === 1) return numbers.slice();

  const result = [];
  const debugSteps = [];

  // 先複製一份
  let nums = numbers.slice();

  // Step 1: 處理開頭的 0 和 5
  while (nums.length > 0 && (nums[0] === 0 || nums[0] === 5)) {
    // 找到第一個非 0/5 的數字
    let firstNonZeroFive = -1;
    for (let i = 0; i < nums.length; i++) {
      if (nums[i] !== 0 && nums[i] !== 5) {
        firstNonZeroFive = i;
        break;
      }
    }

    if (firstNonZeroFive === -1) {
      // 全部都是 0 或 5，全部變成伏位
      // 返回相同數字的陣列（會產生伏位）
      const fillValue = nums[0] === 0 ? 0 : 5;
      return nums.map(() => fillValue);
    }

    // 將開頭的 0/5 替換為找到的第一個非 0/5 數字
    const replacement = nums[firstNonZeroFive];
    for (let i = 0; i < firstNonZeroFive; i++) {
      nums[i] = replacement;
    }
    debugSteps.push(`開頭 0/5 處理: 替換為 ${replacement}`);
    break;
  }

  // Step 2: 處理結尾的 0 和 5
  while (nums.length > 0 && (nums[nums.length - 1] === 0 || nums[nums.length - 1] === 5)) {
    // 找到最後一個非 0/5 的數字
    let lastNonZeroFive = -1;
    for (let i = nums.length - 1; i >= 0; i--) {
      if (nums[i] !== 0 && nums[i] !== 5) {
        lastNonZeroFive = i;
        break;
      }
    }

    if (lastNonZeroFive === -1) {
      // 全部都是 0 或 5（這種情況在 Step 1 應該已經處理）
      const fillValue = nums[0] === 0 ? 0 : 5;
      return nums.map(() => fillValue);
    }

    // 將結尾的 0/5 替換為找到的最後一個非 0/5 數字
    const replacement = nums[lastNonZeroFive];
    for (let i = lastNonZeroFive + 1; i < nums.length; i++) {
      nums[i] = replacement;
    }
    debugSteps.push(`結尾 0/5 處理: 替換為 ${replacement}`);
    break;
  }

  // Step 3: 處理中間的 0 和 5
  // 0 在中間：變成前後數字各自重複（形成伏位）
  // 5 在中間：跳過，但 9-5-1 或 1-5-9 要加倍

  let i = 0;
  while (i < nums.length) {
    const current = nums[i];

    if (current === 0) {
      // 0 在中間：前後數字各自形成伏位
      if (i > 0 && i < nums.length - 1) {
        const prev = result[result.length - 1];
        const next = findNextNonZeroFive(nums, i + 1);
        if (next !== null) {
          result.push(prev); // 前面數字重複
          result.push(next); // 加入後面數字（之後會再加一次形成伏位）
          debugSteps.push(`中間 0 處理: ${prev}${prev}, ${next}...`);
        }
      }
      i++;
    } else if (current === 5) {
      // 5 在中間：檢查是否為 9-5-1 或 1-5-9 的加倍情況
      if (i > 0 && i < nums.length - 1) {
        const prev = result[result.length - 1];
        const next = findNextNonZeroFive(nums, i + 1);

        if (next !== null && isDoublePattern(prev, next)) {
          // 9-5-1 或 1-5-9：加倍重複
          result.push(next);
          result.push(prev);
          result.push(next);
          debugSteps.push(`9-5-1/1-5-9 加倍: ${prev}${next}, ${next}${prev}, ${prev}${next}`);
        }
        // 其他情況：5 被跳過，前後數字直接合併
      }
      i++;
    } else {
      result.push(current);
      i++;
    }
  }

  return result;
}

/**
 * 找到下一個非 0/5 的數字
 */
function findNextNonZeroFive(nums, startIndex) {
  for (let i = startIndex; i < nums.length; i++) {
    if (nums[i] !== 0 && nums[i] !== 5) {
      return nums[i];
    }
  }
  return null;
}

/**
 * 檢查是否為 9-5-1 或 1-5-9 的加倍情況
 */
function isDoublePattern(prev, next) {
  return (prev === 9 && next === 1) || (prev === 1 && next === 9);
}

/**
 * 數字陣列建立配對（sliding window）
 */
function buildPairs(numbers) {
  const pairs = [];
  const pairKeys = [];

  for (let i = 0; i < numbers.length - 1; i++) {
    const pair = `${numbers[i]}-${numbers[i + 1]}`;
    const pairKey = `${numbers[i]}${numbers[i + 1]}`;
    pairs.push(pair);
    pairKeys.push(pairKey);
  }

  return { pairs, pairKeys };
}

/**
 * 配對查表得到星
 */
function mapPairsToStars(pairKeys, customPairToStar = null) {
  const starTable = customPairToStar || PAIR_TO_STAR;
  return pairKeys.map(key => starTable[key] || "未知");
}

/**
 * 統計星的出現次數
 */
function countStars(stars) {
  const counts = {};
  for (const star of stars) {
    counts[star] = (counts[star] || 0) + 1;
  }
  return counts;
}

/**
 * 計算吉凶比例
 */
function calculateLuckProfile(starCounts) {
  let auspiciousTotal = 0;
  let inauspiciousTotal = 0;
  let unknownTotal = 0;

  for (const [star, count] of Object.entries(starCounts)) {
    if (STAR_CATEGORIES.auspicious.includes(star)) {
      auspiciousTotal += count;
    } else if (STAR_CATEGORIES.inauspicious.includes(star)) {
      inauspiciousTotal += count;
    } else {
      unknownTotal += count;
    }
  }

  const total = auspiciousTotal + inauspiciousTotal;
  const auspiciousPercent = total > 0 ? Math.round((auspiciousTotal / total) * 100) : 0;
  const inauspiciousPercent = total > 0 ? 100 - auspiciousPercent : 0;

  return {
    auspiciousTotal,
    inauspiciousTotal,
    unknownTotal,
    ratio: `${auspiciousTotal}:${inauspiciousTotal}`,
    auspiciousPercent,
    inauspiciousPercent,
    isAuspiciousDominant: auspiciousTotal > inauspiciousTotal,
    isInauspiciousDominant: inauspiciousTotal > auspiciousTotal,
    isBalanced: auspiciousTotal === inauspiciousTotal
  };
}

/**
 * 取得主導星（按出現次數排序）
 */
function getDominantStars(starCounts) {
  return Object.entries(starCounts)
    .filter(([star]) => star !== "未知")
    .map(([star, count]) => ({
      star,
      count,
      category: STAR_CATEGORIES.auspicious.includes(star) ? "吉星" : "凶星",
      meaning: STAR_MEANINGS[star]
    }))
    .sort((a, b) => b.count - a.count);
}

/**
 * 產生總結文字
 */
function generateSummary(luckProfile, dominantStars) {
  const parts = [];

  if (luckProfile.isAuspiciousDominant) {
    parts.push(`此名稱吉星佔優勢（${luckProfile.auspiciousPercent}%），整體結構良好。`);
  } else if (luckProfile.isInauspiciousDominant) {
    parts.push(`此名稱凶星較多（${luckProfile.inauspiciousPercent}%），需注意相關影響。`);
  } else {
    parts.push("此名稱吉凶各半，能量較為平衡。");
  }

  if (dominantStars.length > 0) {
    const topStar = dominantStars[0];
    const meaning = STAR_MEANINGS[topStar.star];
    if (meaning) {
      parts.push(`主導星為「${topStar.star}」，${meaning.keywords.join("、")}。`);
    }
  }

  return parts.join("");
}

/**
 * 主分析函數
 */
function analyzeName(name, options = {}) {
  const {
    keepSpaces = false,
    pairToStar = null,
    includeDebug = true
  } = options;

  // 基本處理
  const normalizedName = normalizeName(name, keepSpaces);
  const letters = normalizedName.replace(/ /g, '').split('');

  if (letters.length === 0) {
    return {
      error: "請輸入有效的英文名字",
      originalName: name,
      normalizedName: "",
      letters: [],
      rawNumbers: [],
      processedNumbers: [],
      pairs: [],
      pairKeys: [],
      stars: [],
      starCounts: {},
      luckProfile: {
        auspiciousTotal: 0,
        inauspiciousTotal: 0,
        unknownTotal: 0,
        ratio: "0:0",
        auspiciousPercent: 0,
        inauspiciousPercent: 0,
        isAuspiciousDominant: false,
        isInauspiciousDominant: false,
        isBalanced: true
      },
      dominantStars: [],
      narrativeSummary: "",
      warnings: ["請輸入至少兩個英文字母"]
    };
  }

  // 字母轉數字
  const rawNumbers = lettersToNumbers(letters);

  // 處理 0 和 5
  const processedNumbers = preprocessNumbers(rawNumbers);

  // 建立配對
  const { pairs, pairKeys } = buildPairs(processedNumbers);

  // 查表得星
  const stars = mapPairsToStars(pairKeys, pairToStar);

  // 統計
  const starCounts = countStars(stars);
  const luckProfile = calculateLuckProfile(starCounts);
  const dominantStars = getDominantStars(starCounts);

  // 產生總結
  const narrativeSummary = generateSummary(luckProfile, dominantStars);

  // 警告
  const warnings = [];
  if (stars.includes("未知")) {
    warnings.push("存在未知的數字配對");
  }
  if (letters.length < 2) {
    warnings.push("名字太短，建議至少兩個字母");
  }

  const result = {
    originalName: name,
    normalizedName,
    letters,
    rawNumbers,
    processedNumbers,
    pairs,
    pairKeys,
    stars,
    starCounts,
    luckProfile,
    dominantStars,
    narrativeSummary,
    warnings
  };

  if (includeDebug) {
    result.debug = {
      letterToNumberMap: letters.map((l, i) => `${l}=${rawNumbers[i]}`),
      preprocessingApplied: JSON.stringify(rawNumbers) !== JSON.stringify(processedNumbers),
      pairingMethod: "sliding window"
    };
  }

  return result;
}

// 匯出（支援 ES Module 和 CommonJS）
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    analyzeName,
    normalizeName,
    lettersToNumbers,
    preprocessNumbers,
    buildPairs,
    mapPairsToStars,
    countStars,
    calculateLuckProfile,
    getDominantStars,
    generateSummary,
    LETTER_TO_NUMBER,
    PAIR_TO_STAR,
    STAR_CATEGORIES,
    STAR_MEANINGS,
    REMEDY_RULES
  };
}

// 全域變數（瀏覽器環境）
if (typeof window !== 'undefined') {
  window.MingShu = {
    analyzeName,
    normalizeName,
    lettersToNumbers,
    preprocessNumbers,
    buildPairs,
    mapPairsToStars,
    countStars,
    calculateLuckProfile,
    getDominantStars,
    generateSummary,
    LETTER_TO_NUMBER,
    PAIR_TO_STAR,
    STAR_CATEGORIES,
    STAR_MEANINGS,
    REMEDY_RULES
  };
}
