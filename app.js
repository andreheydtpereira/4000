const firebaseConfig={
apiKey:"AIzaSyCEq8AFWDsJTlJgyGxDP0lKHlpwk-kgjqM",
authDomain:"gestaopendencias-5a5cc.firebaseapp.com",
projectId:"gestaopendencias-5a5cc"
};
firebase.initializeApp(firebaseConfig);
const db=firebase.firestore();
const auth=firebase.auth();

auth.onAuthStateChanged(async user=>{
 if(!user){document.body.innerHTML="Login necessário";return;}
 const doc=await db.collection("users").doc(user.uid).get();
 if(!doc.exists||doc.data().status!="ativo"){auth.signOut();return;}
 document.getElementById("app").innerHTML="Sistema ativo";
});