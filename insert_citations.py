from docx import Document


SOURCE = r"C:\Users\lenovo\Documents\New project\thesis_with_citations.docx"
TARGET = r"C:\Users\lenovo\Documents\New project\计科-初稿-已加参考文献标注.docx"


CITATION_MAP = {
    49: "[1][2][3][10]",
    50: "[5][11]",
    51: "[4][6][7][9]",
    56: "[10][11]",
    57: "[12][14][20]",
    58: "[1][2][25]",
    60: "[16]",
    61: "[18][19][23]",
    62: "[13][15][24]",
    65: "[1][9][10]",
    67: "[5][11]",
    68: "[14][15]",
    70: "[25]",
    71: "[11][25]",
    73: "[23][24]",
    75: "[8][9][25]",
    79: "[16]",
    80: "[18][19][23]",
    81: "[13][15][24]",
    89: "[16]",
    91: "[16]",
    94: "[20][21]",
    96: "[17][18][23]",
    99: "[12][13][24]",
    101: "[22]",
    104: "[22]",
    535: "[1][2][3][10]",
    536: "[16][18][19][23]",
    539: "[16]",
    540: "[18][19][23]",
    541: "[13][15][24]",
}


REFERENCES = [
    "[1] 戴长征, 鲍静. 数字政府治理:基于社会形态演变进程的考察[J]. 中国行政管理, 2017(9):21-27.",
    "[2] 王啸宇, 王宏禹. DT时代的治理模式:发展中的数字政府与数据政务[J]. 河北大学学报(哲学社会科学版), 2018, 43(4):133-143.",
    "[3] 张成福, 谢侃侃. 数字化时代的政府转型与数字政府[J]. 行政论坛, 2020, 27(6):34-41.",
    "[4] 刘民安, 刘润泽, 巩宜萱. 数字空间政府:政务服务改革的福田模式[J]. 公共管理学报, 2021, 18(2):13-22.",
    "[5] 胡海波. 理解整体性政府数据治理:政府与社会的互动[J]. 情报杂志, 2021, 40(3):153-161.",
    "[6] 孙志建. 平台化运作的整体性政府:基于城市运行“一网统管”的个案研究[J]. 政治学研究, 2022(5):39-48.",
    "[7] 曹太鑫, 姜宝, 康伟. 标准化治理何以推进高质量数字政府建设:基于广东省“粤省事”政府服务平台案例研究[J]. 公共管理学报, 2024, 21(2):15-28.",
    "[8] 赵娟, 杨泽森, 张小劲. 趋同性与多样性:数字政府政策扩散模式与影响机制:一个事件史分析[J]. 公共管理学报, 2023, 20(4):38-52.",
    "[9] 陈水生. 数字时代平台治理的运作逻辑:以上海“一网统管”为例[J]. 电子政务, 2021(8):2-14.",
    "[10] 北京大学课题组, 黄璜. 平台驱动的数字政府:能力、转型与现代化[J]. 电子政务, 2020(7):2-30.",
    "[11] 王翔, 郑磊. “公共的”数据治理:公共数据治理的范围、目标与内容框架[J]. 电子政务, 2024(1):2-9.",
    "[12] 李尚昊, 朝乐门. 文本挖掘在中文信息分析中的应用研究述评[J]. 情报科学, 2016, 34(8):153-159.",
    "[13] 王静茹, 陈震. 基于隐含狄利克雷分布的文本主题提取对比研究[J]. 情报科学, 2018, 36(1):96-101.",
    "[14] 刘红波, 林彬. 政策文本计算:一种新的政策研究方法[J]. 中国行政管理, 2018(11):115-121.",
    "[15] 何震宇, 李润子. 基于LDA主题模型的我国科技创新政策变迁研究[J]. 科学学研究, 2020, 38(5):824-832.",
    "[16] 李军, 朱庆华. 网络爬虫技术研究进展[J]. 情报学报, 2021, 40(2):212-224.",
    "[17] 徐菲菲, 冯东升. 文本词向量与预训练语言模型研究[J]. 上海电力大学学报, 2020, 36(4):320-328.",
    "[18] 刘睿珩, 叶霞, 岳增营. 面向自然语言处理任务的预训练模型综述[J]. 计算机应用, 2021, 41(5):1236-1246.",
    "[19] 段丹丹, 唐加山, 温勇, 等. 基于BERT模型的中文短文本分类算法[J]. 计算机工程, 2021, 47(1):79-86.",
    "[20] 宗成庆. 统计自然语言处理[M]. 2版. 北京:清华大学出版社, 2013.",
    "[21] 刘知远, 崔安颀. 自然语言处理入门[M]. 北京:人民邮电出版社, 2019.",
    "[22] 张良均, 王路, 谭立云, 等. Python数据分析与挖掘实战[M]. 2版. 北京:机械工业出版社, 2020.",
    "[23] Devlin J, Chang M W, Lee K, et al. BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding[A]. Burstein J, Doran C, Solorio T. Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers)[C]. Minneapolis: Association for Computational Linguistics, 2019:4171-4186.",
    "[24] Manning C D, Raghavan P, Schütze H. Introduction to Information Retrieval[M]. Cambridge: Cambridge University Press, 2008.",
    "[25] Sundberg L, Holmström J. Citizen-Centricity in Digital Government Research: A Literature Review and Integrative Framework[J]. Information Polity, 2024, 29(1):55-72.",
]


def clear_paragraph(paragraph):
    p = paragraph._element
    for child in list(p):
        p.remove(child)


def set_paragraph_text(paragraph, text):
    clear_paragraph(paragraph)
    paragraph.add_run(text)


def append_citation(paragraph, citation):
    if citation in paragraph.text:
        return
    text = paragraph.text.rstrip()
    set_paragraph_text(paragraph, f"{text}{citation}")


def main():
    doc = Document(SOURCE)

    for idx, citation in CITATION_MAP.items():
        if idx < len(doc.paragraphs):
            para = doc.paragraphs[idx]
            if para.text.strip():
                append_citation(para, citation)

    ref_heading_idx = None
    for i, para in enumerate(doc.paragraphs):
        if para.text.strip() == "参考文献":
            ref_heading_idx = i
            break

    if ref_heading_idx is None:
        doc.add_paragraph("参考文献")
        ref_heading_idx = len(doc.paragraphs) - 1

    start = ref_heading_idx + 1

    while len(doc.paragraphs) < start + len(REFERENCES):
        doc.add_paragraph("")

    for offset, ref in enumerate(REFERENCES):
        set_paragraph_text(doc.paragraphs[start + offset], ref)

    for i in range(start + len(REFERENCES), len(doc.paragraphs)):
        txt = doc.paragraphs[i].text.strip()
        if txt and not txt.startswith("附录"):
            set_paragraph_text(doc.paragraphs[i], "")

    doc.save(TARGET)
    print(TARGET)


if __name__ == "__main__":
    main()
