 document.addEventListener('DOMContentLoaded', function() {
            const columns = 4;
            const delayPerItem = 0.1;  // تاخیر سریع‌تر: 0.1 ثانیه
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const elements = Array.from(document.querySelectorAll('.card-svg'));
                        const sortedElements = [];
                        elements.forEach((element, index) => {
                            const row = Math.floor(index / columns);
                            const col = index % columns;
                            const rowStartIndex = row * columns;
                            sortedElements.push({ element, index: rowStartIndex + (columns - 1 - col) });
                        });
                        sortedElements.sort((a, b) => a.index - b.index);
                        sortedElements.forEach((item, sortedIndex) => {
                            setTimeout(() => {
                                item.element.classList.add('animate');
                            }, sortedIndex * delayPerItem * 1000);
                        });
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1 });
            const elements = document.querySelectorAll('.card-svg');
            elements.forEach(element => observer.observe(element));
        });