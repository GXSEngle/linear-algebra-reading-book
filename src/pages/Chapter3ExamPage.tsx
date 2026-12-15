import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock3 } from 'lucide-react';
import { ChapterExam } from '@/content/ch3/exam';

export function Chapter3ExamPage() {
  useEffect(() => {
    document.title = '第三章综合测试｜线性代数：结构、计算与直觉';
  }, []);

  return (
    <div className="standard-page exam-page">
      <div className="page-inner">
        <div className="page-topline no-print">
          <Link to="/chapter/3" className="page-topline-link">第三章 · 向量空间</Link>
          <span aria-hidden="true">/</span>
          <span>综合测试</span>
        </div>
        <header className="exam-hero">
          <span className="page-kicker">Chapter test · Chapter 03</span>
          <h1 className="exam-title">第三章 · <span className="nowrap">综合测试</span></h1>
          <p className="exam-lede">
            覆盖 n 维向量与线性运算、向量的线性表示与向量组等价、线性相关与线性无关、正交向量组、向量组的秩与极大无关组、
            矩阵的行秩与列秩、向量空间的基、维数与坐标。题型按考试风格组织：选择 28 分、填空 20 分、计算 32 分、综合 20 分；
            建议闭卷 120 分钟完成。
          </p>
          <div className="exam-meta-bar">
            <span><Clock3 size={15} aria-hidden="true" /> 建议 120 分钟</span>
            <span>满分 100 分</span>
            <span>选择 7 · 填空 5 · 计算 4 · 综合 2</span>
            <span>带计时 · 交卷后自动判分</span>
          </div>
          <div className="exam-scope-note">
            <strong>范围说明：</strong> 本卷只覆盖第三章；第四章的一般线性方程组通解、第五章的特征值/相似/二次型不在范围内。
            题目均为原创，只参考你提供的期中试卷的题型与命题习惯，不照搬原题；综合题采用“结果自动判分 + 步骤分自评”，请先写出完整推导再提交。
          </div>
        </header>

        <ChapterExam />

        <div className="exam-after no-print">
          <div>
            <span className="page-kicker">After the paper</span>
            <p>交卷后先看错题解析，再回到五层训练查漏补缺；不要只背答案。</p>
          </div>
          <div className="exam-after-actions">
            <Link to="/chapter/3/practice" className="btn btn--ghost">
              <ArrowLeft size={15} aria-hidden="true" /> 回到五层训练
            </Link>
            <Link to="/chapter/3" className="btn btn--primary">
              回到第三章正文 <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
