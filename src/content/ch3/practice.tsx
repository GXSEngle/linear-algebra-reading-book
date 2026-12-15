import { Link } from 'react-router-dom';
import { QuestionView } from '@/components/quiz/QuestionView';
import { WrittenQuestion } from '@/components/quiz/WrittenQuestion';
import { PRACTICE_LAYERS } from './practice-data';

export function ChapterPractice() {
  return (
    <div className="practice-content">
      <div className="exam-paper-instructions">
        <strong>怎么用第三章的五层坡道</strong>
        <ol>
          <li>
            共 20 题：17 道即时判分题（单选、多选、判断、数值、表达式、多空、排序、矩阵）与 3 道书面题（L4 一道、L5 两道）。
            先独立作答，提交后再看解析；书面题先写完整步骤，再点「我已写完，对照解答」。
          </li>
          <li>
            每一层先读“策略说明”，做完统计一次正确率。某层错一半以上，回到对应小节重读例题与实验，而不是继续硬刷下一层。
          </li>
          <li>
            书面题按考试标准写关键步骤：相关/无关要把参数分类写全；求秩与极大无关组要写清“向量作列、化行最简形、看主元列、回到原向量组”；
            坐标题要按基的顺序写系数并回代；正交化题要写清每一步投影公式与分母。证明题先写条件，再写依据与结论。
          </li>
          <li>
            五层做完后，去{' '}
            <Link to="/chapter/3/exam" className="text-link" style={{ fontSize: 'inherit', display: 'inline' }}>
              第三章综合测试（100 分，带计时）
            </Link>{' '}
            限时 120 分钟，按考试节奏写一遍。
          </li>
        </ol>
      </div>

      {PRACTICE_LAYERS.map((layer) => {
        const total = layer.questions.length + layer.written.length;
        const titleId = `practice-${layer.code.toLowerCase()}-title`;
        return (
          <section
            key={layer.code}
            className="practice-layer"
            id={`practice-${layer.code.toLowerCase()}`}
            aria-labelledby={titleId}
          >
            <div className="practice-layer-head">
              <div className="practice-layer-main">
                <span className="practice-layer-code" aria-hidden="true">
                  {layer.code}
                </span>
                <div>
                  <h2 id={titleId}>{layer.title}</h2>
                  <p>{layer.strategy}</p>
                </div>
              </div>
              <div className="practice-layer-meta">{layer.meta}</div>
            </div>

            <div className="quiz-list">
              {layer.questions.map((question, index) => (
                <QuestionView
                  key={question.id}
                  question={question}
                  number={index + 1}
                  total={total}
                />
              ))}
              {layer.written.map((question) => (
                <WrittenQuestion key={question.id} question={question} />
              ))}
            </div>
          </section>
        );
      })}

      <div className="exam-answer-key-note">
        <strong>做完之后：</strong>不要只对答案。把错题按「概念不清 / 公式记错 / 主元列取错 / 计算失误 / 步骤不完整」分类；
        书面题对照评分要点，检查自己是否写全了「依据 + 关键一步 + 结论」。确认五层都稳定后，再用综合测试限时自测；
        测试会按选择、填空、计算、综合四种题型覆盖本章主线，建议先把 L4、L5 的书面题完整写一遍。
      </div>
    </div>
  );
}
