const profileCard = document.getElementById('profileCard');
const profileName = document.getElementById('profileName');
const profileRole = document.getElementById('profileRole');
const profileBio = document.getElementById('profileBio');
const profileImage = document.getElementById('profileImage');
const updateNameBtn = document.getElementById('updateNameBtn');
const updateRoleBtn = document.getElementById('updateRoleBtn');
const toggleStatusBtn = document.getElementById('toggleStatusBtn');
const changeImageBtn = document.getElementById('changeImageBtn');
const statusIndicator = document.getElementById('statusIndicator');


updateNameBtn.addEventListener('click', function() {
    const newName = prompt('Enter new name:', profileName.textContent);
    if (newName && newName.trim() !== '') {
        profileName.textContent = newName.trim();
        
        
        profileName.style.color = '#4a90e2';
        setTimeout(() => {
            profileName.style.color = '';
        }, 500);
    }
});

updateRoleBtn.addEventListener('click', function() {
    const newRole = prompt('Enter new role:', profileRole.textContent);
    if (newRole && newRole.trim() !== '') {
        profileRole.textContent = newRole.trim();
        
        
        profileRole.style.color = '#7b68ee';
        setTimeout(() => {
            profileRole.style.color = '';
        }, 500);
    }
});


let isActive = true;

toggleStatusBtn.addEventListener('click', function() {
    
    profileCard.classList.toggle('active-status');
    
    
    isActive = !isActive;
    if (isActive) {
        statusIndicator.textContent = 'Active';
        statusIndicator.style.background = 'rgba(76, 175, 80, 0.2)';
        toggleStatusBtn.textContent = 'Toggle Active Status';
    } else {
        statusIndicator.textContent = 'Inactive';
        statusIndicator.style.background = 'rgba(244, 67, 54, 0.2)';
        toggleStatusBtn.textContent = 'Toggle Active Status';
    }
    
   
    toggleStatusBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        toggleStatusBtn.style.transform = '';
    }, 200);
});


changeImageBtn.addEventListener('click', function() {
    const newImageUrl = prompt('Enter new image URL:', profileImage.src);
    if (newImageUrl && newImageUrl.trim() !== '') {
        
        const testImage = new Image();
        testImage.onload = function() {
            profileImage.src = newImageUrl.trim();
            
            
            profileImage.style.transform = 'scale(1.1)';
            setTimeout(() => {
                profileImage.style.transform = '';
            }, 300);
        };
        testImage.onerror = function() {
            alert('Error: The provided URL does not point to a valid image. Please try again.');
        };
        testImage.src = newImageUrl.trim();
    }
});


profileCard.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-5px)';
});

profileCard.addEventListener('mouseleave', function() {
    if (!this.classList.contains('active-status')) {
        this.style.transform = 'translateY(0)';
    }
});


window.addEventListener('load', function() {
    profileCard.style.opacity = '0';
    profileCard.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        profileCard.style.transition = 'all 0.5s ease';
        profileCard.style.opacity = '1';
        profileCard.style.transform = 'translateY(0)';
    }, 300);
});