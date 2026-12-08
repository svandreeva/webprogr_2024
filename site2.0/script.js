function toggleDetails(courseId) {
    const details = document.getElementById(courseId);
    details.style.display = details.style.display === 'block' ? 'none' : 'block';
}

function openOrderForm(courseName) {
    document.getElementById('course').value = courseName;
    document.getElementById('orderForm').style.display = 'block';
}

function closeOrderForm() {
    document.getElementById('orderForm').style.display = 'none';
}

document.getElementById('form').addEventListener('submit', function(event) {
    event.preventDefault();
    alert('Оплата успешно завершена!');
    closeOrderForm();
});
