import { TEXT_SIZE_SCALE_KEY, TEXT_SIZE_SCALES } from "./storage";

export function TextSizeScaleInitializer() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `try{const size=localStorage.getItem(${JSON.stringify(TEXT_SIZE_SCALE_KEY)});if(${JSON.stringify(TEXT_SIZE_SCALES)}.includes(size)){document.documentElement.dataset.textSize=size;}}catch{}`,
      }}
    />
  );
}

export function TextSizeInitializer() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `(function(){try{if(localStorage.getItem('text-size-large')==='true'){document.documentElement.classList.add('large-text');}}catch(e){}})();`,
      }}
    />
  );
}
