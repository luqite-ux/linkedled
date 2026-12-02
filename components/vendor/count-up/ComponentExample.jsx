'use client';
import React from 'react';
import './preview.css';
import CountUp from './source/CountUp/CountUp'
export default function Example(){const navigate=value=>{const output=document.getElementById('selection');if(output)output.textContent=String(value)};const onSelect=navigate;const handleClick=navigate;
return <section onClickCapture={event=>{const link=event.target.closest?.('a[href]');if(link){event.preventDefault();navigate('演示选择：'+link.textContent)}}} className="anli-official-example anli-example-text"><CountUp
  from={0}
  to={100}
  mode="count"
  easing="easeOut"
  format="standard"
  separator=","
  prefix=""
  suffix=""
  direction="up"
  duration={1}
  delay={0}
  trigger="view"
  replayOnHover
  className="count-up-text"
/></section>}