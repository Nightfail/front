type TextObject = {
  id: string;
  name: string;
  type: 'text';
  content: string;
  width: number;
  height: number;
  x: number;
  y: number;
  fontFamily: string;
  fontSize: number;
  color: string;
};

type ImageObject = {
  id: string;
  name: string;
  type: 'image';
  src: string;
  width: number;
  height: number;
  x: number;
  y: number;
};

type SlideObject = TextObject | ImageObject;

export { TextObject, ImageObject, SlideObject };
