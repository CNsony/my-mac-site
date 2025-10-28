export default function SimpleNotes() {
  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold">备忘录</h2>
      <p>这是一个示例应用窗口。你可以拖动窗口标题栏移动它。</p>
      <ul className="list-disc pl-5 text-sm">
        <li>点击不同图标可打开多个窗口</li>
        <li>点击标题栏将窗口置顶</li>
        <li>右上角红色按钮可关闭窗口</li>
      </ul>
    </div>
  );
}


