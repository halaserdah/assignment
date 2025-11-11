import React, { useState } from 'react';

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 0,
      type: 'cover',
      title: 'مدرسة المستقبل المشرق',
      subtitle: 'رحلة تعليمية متميزة من الروضة حتى الصف الرابع',
      tagline: 'نبني المستقبل... طفل واحد في كل مرة'
    },
    {
      id: 1,
      type: 'section',
      title: 'القسم الأول',
      subtitle: 'المنهج الدراسي'
    },
    {
      id: 2,
      type: 'content',
      title: 'المنهج المختار: البكالوريا الدولية (IB PYP)',
      content: [
        {
          subtitle: 'لماذا اخترنا البكالوريا الدولية؟',
          points: [
            'منهج متكامل يركز على تطوير الطفل بشكل شامل (عقلياً، اجتماعياً، عاطفياً، وجسدياً)',
            'يشجع على التفكير النقدي والاستقصاء والبحث منذ الصغر',
            'معترف به عالمياً ويسهل الانتقال بين المدارس الدولية',
            'يطور مهارات القرن الحادي والعشرين بشكل طبيعي ضمن المنهج',
            'يحترم التنوع الثقافي ويعزز الوعي العالمي'
          ]
        }
      ]
    },
    {
      id: 3,
      type: 'comparison',
      title: 'مقارنة المناهج الدراسية',
      comparisons: [
        {
          curriculum: 'البكالوريا الدولية (IB PYP)',
          pros: [
            'تعلم قائم على الاستقصاء والبحث',
            'تطوير مهارات التفكير النقدي',
            'منهج متعدد التخصصات',
            'تقييم شامل ومستمر'
          ],
          focus: 'المتعلم والاستقصاء'
        },
        {
          curriculum: 'المنهج الأمريكي',
          pros: [
            'مرونة في التدريس',
            'تركيز على المهارات الأساسية',
            'تقييم معياري واضح'
          ],
          focus: 'المحتوى والمهارات'
        },
        {
          curriculum: 'منهج وزارة التربية والتعليم',
          pros: [
            'يعزز الهوية الوطنية',
            'متوافق مع البيئة المحلية',
            'تكلفة أقل'
          ],
          focus: 'المحتوى الأكاديمي'
        }
      ]
    },
    {
      id: 4,
      type: 'content',
      title: 'تركيز المنهج',
      content: [
        {
          subtitle: 'منهج يركز على المتعلم والاستقصاء',
          points: [
            'الطالب هو محور العملية التعليمية',
            'التعلم من خلال الاستقصاء والبحث عن الإجابات',
            'حل المشكلات الحقيقية من البيئة المحيطة',
            'التعلم النشط والتجريبي',
            'تطوير مهارات التفكير الناقد والإبداعي'
          ]
        }
      ]
    },
    {
      id: 5,
      type: 'values',
      title: 'القيم الأساسية لمدرستنا',
      values: [
        {
          icon: '🌟',
          title: 'التميز والإبداع',
          description: 'نسعى للتميز في كل ما نقوم به، ونشجع الإبداع والابتكار لدى طلابنا ومعلمينا'
        },
        {
          icon: '🤝',
          title: 'الاحترام والتعاون',
          description: 'نحترم التنوع ونقدر الاختلافات، ونعمل معاً كفريق واحد لتحقيق أهدافنا'
        },
        {
          icon: '💡',
          title: 'حب التعلم مدى الحياة',
          description: 'نغرس في طلابنا حب المعرفة والفضول والرغبة في التعلم المستمر'
        }
      ]
    },
    {
      id: 6,
      type: 'content',
      title: 'التخطيط للدروس',
      content: [
        {
          subtitle: 'نهج تعاوني متكامل',
          points: [
            'التخطيط المشترك بين المعلمين حسب المرحلة الدراسية والوحدات الاستقصائية',
            'اجتماعات أسبوعية للتخطيط والتنسيق بين المعلمين',
            'وحدات استقصائية متعددة التخصصات تربط بين المواد المختلفة',
            'مرونة في التخطيط الفردي لتلبية احتياجات الطلاب المختلفة',
            'استخدام إطار PYP للتخطيط (المفاهيم، المهارات، الإجراءات)',
            'تقييم مستمر وتعديل الخطط بناءً على تقدم الطلاب'
          ]
        }
      ]
    },
    {
      id: 7,
      type: 'section',
      title: 'القسم الثاني',
      subtitle: 'مهارات القرن الحادي والعشرين'
    },
    {
      id: 8,
      type: 'skills',
      title: 'المهارات الأساسية الثلاث',
      skills: [
        {
          icon: '🧠',
          title: 'التفكير وممارسة التعلم',
          importance: [
            'تطوير مهارات التفكير النقدي والإبداعي',
            'تعلم كيفية التعلم والتنظيم الذاتي',
            'حل المشكلات واتخاذ القرارات',
            'التفكير التأملي والتقييم الذاتي'
          ],
          implementation: 'المستوى 3: دمج مهارات التفكير في جميع الوحدات الاستقصائية، استخدام استراتيجيات التفكير المرئي، تشجيع الأسئلة المفتوحة'
        },
        {
          icon: '💻',
          title: 'الكفايات المتعلقة بتكنولوجيا المعلومات والاتصالات',
          importance: [
            'استخدام التكنولوجيا كأداة للتعلم والإبداع',
            'الأمان الرقمي والمواطنة الرقمية',
            'البحث عن المعلومات وتقييمها',
            'التواصل والتعاون الرقمي'
          ],
          implementation: 'المستوى 2-3: دمج التكنولوجيا في المشاريع، استخدام تطبيقات تعليمية تفاعلية، تعليم البرمجة الأساسية، إنشاء محتوى رقمي'
        },
        {
          icon: '🌍',
          title: 'المشاركة الفعالة ببناء مستقبل مستدام',
          importance: [
            'الوعي البيئي والمسؤولية الاجتماعية',
            'فهم التحديات العالمية والمحلية',
            'اتخاذ إجراءات إيجابية للتغيير',
            'تطوير عقلية المواطن العالمي'
          ],
          implementation: 'المستوى 3: مشاريع خدمة المجتمع، حملات توعية بيئية، شراكات مع منظمات محلية، وحدات استقصائية حول الاستدامة'
        }
      ]
    },
    {
      id: 9,
      type: 'assessment',
      title: 'تنفيذ مستويات عالية من مهارات القرن 21',
      content: [
        {
          subtitle: 'استراتيجيات التنفيذ',
          points: [
            'المستوى 2: دمج المهارات في الأنشطة الصفية بشكل منتظم',
            'المستوى 3: جعل المهارات جزءاً أساسياً من ثقافة المدرسة',
            'التقييم المستمر من خلال الملاحظة والتوثيق',
            'استخدام محافظ الأعمال (Portfolios) لتوثيق التقدم',
            'مشاريع متعددة التخصصات تدمج عدة مهارات',
            'شراكات مع الأسر والمجتمع لتعزيز المهارات',
            'تطوير مهني مستمر للمعلمين في مهارات القرن 21'
          ]
        }
      ]
    },
    {
      id: 10,
      type: 'motto',
      title: 'شعار مدرستنا',
      motto: 'نحن المستكشفون الصغار',
      call: 'أيها المستكشفون، ماذا سنكتشف اليوم؟',
      response: 'سنكتشف عالماً جديداً من المعرفة والإبداع!',
      values: [
        '🔍 نستكشف بفضول',
        '💪 نتحدى أنفسنا',
        '🌟 نبدع بثقة',
        '🤝 نتعاون بحب',
        '🌱 ننمو كل يوم'
      ]
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const slide = slides[currentSlide];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Navigation */}
      <div className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-600 transition-colors"
            >
              السابق
            </button>
            <button
              onClick={nextSlide}
              disabled={currentSlide === slides.length - 1}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-600 transition-colors"
            >
              التالي
            </button>
          </div>
          <div className="text-sm text-gray-600">
            الشريحة {currentSlide + 1} من {slides.length}
          </div>
        </div>
      </div>

      {/* Slide Content */}
      <div className="pt-20 pb-10 px-4 min-h-screen flex items-center justify-center">
        <div className="max-w-6xl w-full fade-in">
          {slide.type === 'cover' && (
            <div className="text-center space-y-8">
              <div className="space-y-4">
                <h1 className="text-6xl font-bold gradient-text mb-4">
                  {slide.title}
                </h1>
                <p className="text-2xl text-gray-700 font-semibold">
                  {slide.subtitle}
                </p>
                <div className="mt-8 inline-block bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-4 rounded-full text-xl font-bold shadow-lg">
                  {slide.tagline}
                </div>
              </div>
              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl shadow-lg">
                  <div className="text-4xl mb-3">🎓</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">تعليم متميز</h3>
                  <p className="text-gray-600">منهج البكالوريا الدولية</p>
                </div>
                <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl shadow-lg">
                  <div className="text-4xl mb-3">🌟</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">مهارات المستقبل</h3>
                  <p className="text-gray-600">القرن الحادي والعشرين</p>
                </div>
                <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl shadow-lg">
                  <div className="text-4xl mb-3">❤️</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">بيئة محبة</h3>
                  <p className="text-gray-600">من الروضة للصف الرابع</p>
                </div>
              </div>
            </div>
          )}

          {slide.type === 'section' && (
            <div className="text-center space-y-6">
              <div className="inline-block bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-full text-lg font-semibold mb-4">
                {slide.title}
              </div>
              <h2 className="text-5xl font-bold text-gray-800">
                {slide.subtitle}
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
            </div>
          )}

          {slide.type === 'content' && (
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">
                {slide.title}
              </h2>
              {slide.content.map((section, idx) => (
                <div key={idx} className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg">
                  <h3 className="text-2xl font-bold text-blue-600 mb-6">
                    {section.subtitle}
                  </h3>
                  <ul className="space-y-4">
                    {section.points.map((point, pidx) => (
                      <li key={pidx} className="flex items-start gap-3">
                        <span className="text-2xl text-green-500 flex-shrink-0">✓</span>
                        <span className="text-lg text-gray-700 leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {slide.type === 'comparison' && (
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">
                {slide.title}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {slide.comparisons.map((comp, idx) => (
                  <div
                    key={idx}
                    className={`bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg ${
                      idx === 0 ? 'ring-4 ring-blue-500 transform scale-105' : ''
                    }`}
                  >
                    {idx === 0 && (
                      <div className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-bold inline-block mb-4">
                        المنهج المختار
                      </div>
                    )}
                    <h3 className="text-xl font-bold text-gray-800 mb-4">
                      {comp.curriculum}
                    </h3>
                    <div className="mb-4">
                      <p className="text-sm font-semibold text-purple-600 mb-2">التركيز:</p>
                      <p className="text-gray-700">{comp.focus}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-green-600 mb-2">المميزات:</p>
                      <ul className="space-y-2">
                        {comp.pros.map((pro, pidx) => (
                          <li key={pidx} className="flex items-start gap-2">
                            <span className="text-green-500">•</span>
                            <span className="text-sm text-gray-700">{pro}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {slide.type === 'values' && (
            <div className="space-y-8">
              <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">
                {slide.title}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {slide.values.map((value, idx) => (
                  <div
                    key={idx}
                    className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg text-center hover:transform hover:scale-105 transition-transform"
                  >
                    <div className="text-6xl mb-4">{value.icon}</div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">
                      {value.title}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {slide.type === 'skills' && (
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">
                {slide.title}
              </h2>
              <div className="space-y-6">
                {slide.skills.map((skill, idx) => (
                  <div key={idx} className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="text-5xl">{skill.icon}</div>
                      <h3 className="text-2xl font-bold text-gray-800">
                        {skill.title}
                      </h3>
                    </div>
                    <div className="mb-6">
                      <h4 className="text-lg font-bold text-blue-600 mb-3">أهمية التركيز:</h4>
                      <ul className="space-y-2">
                        {skill.importance.map((point, pidx) => (
                          <li key={pidx} className="flex items-start gap-3">
                            <span className="text-blue-500">•</span>
                            <span className="text-gray-700">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-purple-50 rounded-xl p-4">
                      <h4 className="text-lg font-bold text-purple-600 mb-2">التنفيذ:</h4>
                      <p className="text-gray-700">{skill.implementation}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {slide.type === 'assessment' && (
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">
                {slide.title}
              </h2>
              {slide.content.map((section, idx) => (
                <div key={idx} className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg">
                  <h3 className="text-2xl font-bold text-blue-600 mb-6">
                    {section.subtitle}
                  </h3>
                  <ul className="space-y-4">
                    {section.points.map((point, pidx) => (
                      <li key={pidx} className="flex items-start gap-3">
                        <span className="text-2xl text-purple-500 flex-shrink-0">→</span>
                        <span className="text-lg text-gray-700 leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {slide.type === 'motto' && (
            <div className="text-center space-y-8">
              <h2 className="text-4xl font-bold text-gray-800 mb-8">
                {slide.title}
              </h2>
              <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white rounded-3xl p-12 shadow-2xl">
                <div className="text-7xl mb-6">🔍✨</div>
                <h3 className="text-5xl font-bold mb-8">
                  {slide.motto}
                </h3>
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 mb-6">
                  <p className="text-2xl font-semibold mb-4">المدير:</p>
                  <p className="text-3xl mb-6">"{slide.call}"</p>
                  <p className="text-2xl font-semibold mb-4">الطلاب:</p>
                  <p className="text-3xl font-bold">"{slide.response}"</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-8">
                  {slide.values.map((value, idx) => (
                    <div
                      key={idx}
                      className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-xl font-semibold"
                    >
                      {value}
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-12 text-2xl text-gray-700 font-semibold">
                شكراً لكم 🌟
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goToSlide(idx)}
            className={`w-3 h-3 rounded-full transition-all ${
              idx === currentSlide
                ? 'bg-blue-500 w-8'
                : 'bg-gray-300 hover:bg-gray-400'
            }`}
            aria-label={`الذهاب إلى الشريحة ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
