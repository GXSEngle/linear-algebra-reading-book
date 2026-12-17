import { Opener as Ch5Opener, S1 as Ch5S1, S2 as Ch5S2, S3 as Ch5S3, S4 as Ch5S4, S5 as Ch5S5 } from './ch5/Chapter';
import { Opener as Ch4Opener, S1, S2, S3, S4, S5 } from './ch4/sections';
import type { ComponentType } from 'react';
import { getChapter, getChapterUtilityPaths } from './book';
import { ChapterOpener as Ch1Opener } from './ch1/opener';
import { Section1 as Ch1S1 } from './ch1/s1';
import { Section2 as Ch1S2 } from './ch1/s2';
import { Section3 as Ch1S3 } from './ch1/s3';
import { Section4 as Ch1S4 } from './ch1/s4';
import { Section5 as Ch1S5 } from './ch1/s5';
import { Section6 as Ch1S6 } from './ch1/s6';
import { ChapterOpener as Ch2Opener } from './ch2/opener';
import { Section1 as Ch2S1 } from './ch2/s1';
import { Section2 as Ch2S2 } from './ch2/s2';
import { Section3 as Ch2S3 } from './ch2/s3';
import { Section4 as Ch2S4 } from './ch2/s4';
import { Section5 as Ch2S5 } from './ch2/s5';
import { Section6 as Ch2S6 } from './ch2/s6';
import { ChapterOpener as Ch3Opener } from './ch3/opener';
import { Section1 as Ch3S1 } from './ch3/s1';
import { Section2 as Ch3S2 } from './ch3/s2';
import { Section3 as Ch3S3 } from './ch3/s3';
import { Section4 as Ch3S4 } from './ch3/s4';
import { Section5 as Ch3S5 } from './ch3/s5';

export interface ReadingChapterConfig {
  opener: ComponentType;
  sections: Record<string, ComponentType>;
  endTitle: string;
  endChecks: string[];
  endNote: string;
  practiceLabel: string;
  examLabel: string;
  next?: {
    eyebrow: string;
    linkLabel: string;
    to: string;
  };
}

export const readingChapters: Record<number, ReadingChapterConfig> = {
  5: {
    opener: Ch5Opener, sections: {s1:Ch5S1,s2:Ch5S2,s3:Ch5S3,s4:Ch5S4,s5:Ch5S5},
    endTitle:'把新坐标选对，把条件写全。',
    endChecks:['能用齐次方程求特征空间','能说明相似与合同的区别','能验证正交对角化','能识别正定与退化边界'],
    endNote:'先完成章节诊断，再做全书复习。',
    practiceLabel:'第五章五层训练',examLabel:'第五章综合测试',
    next:{eyebrow:'全书复习',linkLabel:'终章 · 从理解到掌握',to:'/finale'}
  },
  4: {
    opener: Ch4Opener, sections: {s1:S1,s2:S2,s3:S3,s4:S4,s5:S5},
    endTitle:'把四个问题连成一个完整答案。',
    endChecks:['能用两个秩判断是否相容；','能解释主变量与自由变量；','能求并验证基础解系；','能用特解加齐次通解写出全部解；','能完整讨论参数特殊值。'],
    endNote:'用纸笔重做消元，检查每个方向，最后进行100分学习诊断。',
    practiceLabel:'第四章五层训练', examLabel:'第四章综合测试 · 100分', next:{eyebrow:'下一章',linkLabel:'第五章 · 相似矩阵与二次型',to:'/chapter/5'}
  },
  1: {
    opener: Ch1Opener,
    sections: {
      s1: Ch1S1,
      s2: Ch1S2,
      s3: Ch1S3,
      s4: Ch1S4,
      s5: Ch1S5,
      s6: Ch1S6,
    },
    endTitle: '合上这一章之前，问自己五个问题。',
    endChecks: [
      '看到一个排列，能独立写出逆序数，并判断奇偶性；',
      '看到二阶、三阶行列式，能先检查符号，再下笔计算；',
      '面对一个高阶行列式，能先观察结构，再决定“化三角、拆行、展开还是递推”；',
      '能用替换行解释余子式之和，并说清每一步用了哪条性质；',
      '能用克拉默法则求唯一解，并判断含参数方程组何时有唯一解。',
    ],
    endNote:
      '如果有一项还不太确定，不必重读整章：回到对应小节，重做那一道例题或实验，再合上书写一次。接下来，用一次分层训练查漏补缺，再用一份仿期中风格的专项卷检验自己。',
    practiceLabel: '进入五层训练',
    examLabel: '期中风格专项卷 · 100 分',
    next: {
      eyebrow: '下一章 · 已完整编写',
      linkLabel: '第二章 矩阵：从“一个数”到“一张变换说明书”',
      to: '/chapter/2',
    },
  },
  2: {
    opener: Ch2Opener,
    sections: {
      s1: Ch2S1,
      s2: Ch2S2,
      s3: Ch2S3,
      s4: Ch2S4,
      s5: Ch2S5,
      s6: Ch2S6,
    },
    endTitle: '合上这一章之前，问自己六个问题。',
    endChecks: [
      '拿到一个矩阵，能说清它的行数、列数、阶数与类型；',
      '能判断两个矩阵能否相加、能否相乘，并按“行乘列”算对乘积；',
      '能分清 AB 与 BA、Aᵀ 与 A、A* 与 A⁻¹，不把运算顺序与转置顺序弄反；',
      '会用 |A| ≠ 0 判断可逆，会用伴随矩阵或初等行变换求逆；',
      '会把矩阵方程整理成 AX = B、XA = B 或 (A − kE)X = … 的形式并求解；',
      '会用初等行变换化行阶梯形求秩，并讨论含参数矩阵的秩。',
    ],
    endNote:
      '如果有一项还不太确定，回到对应小节重做例题或实验，再合上书写一次。接下来用五层训练查漏补缺，再用一次带计时的第二章综合测试检验自己。',
    practiceLabel: '进入第二章五层训练',
    examLabel: '第二章综合测试 · 100 分',
    next: {
      eyebrow: '下一章 · 已完整编写',
      linkLabel: '第三章 向量空间：从“一组向量”到“空间的结构”',
      to: '/chapter/3',
    },
  },
  3: {
    opener: Ch3Opener,
    sections: {
      s1: Ch3S1,
      s2: Ch3S2,
      s3: Ch3S3,
      s4: Ch3S4,
      s5: Ch3S5,
    },
    endTitle: '合上这一章之前，问自己六个问题。',
    endChecks: [
      '能判断一个向量能否由一组向量线性表示，并说清“向量组等价”的含义；',
      '能用定义、行列式或行变换判断一组向量线性相关还是线性无关，并求出非零线性关系；',
      '能求向量组的极大无关组与秩，并解释主元列为什么给出极大无关组；',
      '能说清并会用“矩阵的行秩 = 列秩 = 矩阵的秩”；',
      '能判断一组向量是否为基、求子空间的维数，并在不同基下求坐标；',
      '能用内积判断正交、用施密特方法正交化，并解释正交向量组为什么线性无关。',
    ],
    endNote:
      '如果有一项还不太确定，回到对应小节重做例题或实验，再合上书写一次。接下来用五层训练查漏补缺，再用一次带计时的第三章综合测试检验自己。',
    practiceLabel: '进入第三章五层训练',
    examLabel: '第三章综合测试 · 100 分',
    next: {
      eyebrow: '下一章 · 可阅读',
      linkLabel: '第四章 线性方程组：从“有没有解”到“解的结构”',
      to: '/chapter/4',
    },
  },
};

export function getReadingConfig(chapterId: number): ReadingChapterConfig | undefined {
  return readingChapters[chapterId];
}

export function getReadingUtilityPaths(chapterId: number) {
  return getChapterUtilityPaths(chapterId);
}

export function getReadingChapter(chapterId: number) {
  return getChapter(chapterId);
}
