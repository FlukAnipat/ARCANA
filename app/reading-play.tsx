"use client";

import { useState } from "react";
import type { Category } from "@/lib/reading";
import { getPlayQuestions } from "@/lib/reading-play";
import { ArrowIcon, SparkleIcon } from "./arcana-sigil";

export function ReadingPlay({ category, categoryName }: { category: Category; categoryName: string }) {
  const questions = getPlayQuestions(category);
  const [position, setPosition] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const current = questions[position];
  const selected = current ? answers[current.id] : undefined;
  const answered = questions.filter((question) => answers[question.id] !== undefined);

  return (
    <section className="reading-play" aria-label="คำถามเล่นต่อ">
      <div className="play-heading">
        <p className="overline">A LITTLE MORE ABOUT YOU</p>
        <h2>เล่นต่ออีกนิด<br /><em>รู้จักตัวเองอีกหน่อย</em></h2>
        <p>คำถามสั้น ๆ เรื่องความชอบและเรื่องที่กำลังคิด เล่นข้ามข้อหรือกลับมาตอบใหม่ได้ คำตอบอยู่เฉพาะหน้านี้ ไม่เปลี่ยนไพ่หรือผลครั้งแรก</p>
      </div>
      {current ? (
        <div className="play-layout">
          <div className="play-progress" aria-label={`คำถามข้อที่ ${position + 1} จาก ${questions.length}`}>
            <span>คำถาม {String(position + 1).padStart(2, "0")} / {String(questions.length).padStart(2, "0")}</span>
            <div className="play-progress-track"><span style={{ width: `${((position + 1) / questions.length) * 100}%` }} /></div>
            <small>{categoryName} · เล่นเพื่อความสนุก</small>
          </div>
          <h3 id="play-question">{current.prompt}</h3>
          <div className="play-options" role="group" aria-labelledby="play-question">
            {current.options.map((option, index) => (
              <button key={option.label} type="button" className={`play-option ${selected === index ? "is-selected" : ""}`}
                aria-pressed={selected === index} onClick={() => setAnswers({ ...answers, [current.id]: index })}>
                {option.color && <span className="play-swatch" style={{ backgroundColor: option.color }} aria-hidden="true" />}
                <span>{option.label}</span><ArrowIcon />
              </button>
            ))}
          </div>
          <div className="play-reply" aria-live="polite" aria-atomic="true">
            {selected === undefined
              ? <p>เลือกคำตอบที่ชอบได้เลย ไม่มีข้อถูกหรือผิด</p>
              : <><SparkleIcon /><p>{current.options[selected].reply}</p></>}
          </div>
          <div className="play-navigation">
            {position > 0 && <button type="button" className="play-back" onClick={() => setPosition(position - 1)}>ย้อนข้อก่อน</button>}
            <button type="button" className="outline-button" onClick={() => setPosition(position + 1)}>
              {position === questions.length - 1 ? "ดูคำตอบที่เลือก" : selected === undefined ? "ข้ามข้อนี้" : "คำถามถัดไป"} <ArrowIcon />
            </button>
          </div>
        </div>
      ) : (
        <div className="play-finish" aria-live="polite">
          <SparkleIcon className="play-finish-star" />
          <h3>เรื่องเล็ก ๆ ที่เลือกไว้</h3>
          <p>นี่เป็นแค่สิ่งที่ชอบและความคิดในตอนนี้ เปลี่ยนคำตอบเมื่อไรก็ได้ ไม่ใช่ผลทำนายใหม่</p>
          {answered.length > 0 ? <ul>{answered.map((question) => (
            <li key={question.id}><span>{question.prompt}</span><strong>{question.options[answers[question.id]].label}</strong></li>
          ))}</ul> : <p>ยังไม่ได้เลือกคำตอบ ลองเล่นใหม่ได้ทุกเมื่อ</p>}
          <button type="button" className="outline-button" onClick={() => { setPosition(0); setAnswers({}); }}>เล่นคำถามอีกครั้ง <ArrowIcon /></button>
        </div>
      )}
    </section>
  );
}
